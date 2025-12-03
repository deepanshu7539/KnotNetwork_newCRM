const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const { pool } = require('../config/database');
const jwtService = require('../services/jwtService');
const emailService = require('../services/emailService');

// Register new user
const register = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      password,
      confirmPassword,
      terms
    } = req.body;

    // Validate password confirmation
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Password confirmation does not match password'
      });
    }

    // Check if user already exists
    const [existingUsers] = await pool.execute(
      'SELECT id, email_verified FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Check if email is verified (for pre-registration verification)
    const [verifiedOtps] = await pool.execute(
      'SELECT id FROM email_verifications WHERE email = ? AND is_used = TRUE ORDER BY created_at DESC LIMIT 1',
      [email]
    );

    if (verifiedOtps.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please verify your email first before completing registration'
      });
    }

    // Hash password
    const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Create user with email already verified
    const userId = uuidv4();
    await pool.execute(
      'INSERT INTO users (id, first_name, last_name, email, phone, address, password_hash, email_verified) VALUES (?, ?, ?, ?, ?, ?, ?, TRUE)',
      [userId, firstName, lastName, email, phone, address, passwordHash]
    );

    // Send welcome email
    const emailResult = await emailService.sendWelcomeEmail(email, firstName);

    if (!emailResult.success) {
      console.error('❌ Welcome email failed:', emailResult.error);
      // Continue anyway
    }

    res.status(201).json({
      success: true,
      message: 'Registration successful! Welcome to KnotNetworks.',
      data: {
        userId,
        email,
        emailVerified: true
      }
    });

  } catch (error) {
    console.error('❌ Registration error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again.'
    });
  }
};

// Send OTP for email verification (during registration)
const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    // Clean up any orphaned email verification records for this email
    // (records that exist but user doesn't exist anymore)
    await pool.execute(
      'DELETE FROM email_verifications WHERE email = ? AND user_id IS NOT NULL AND user_id NOT IN (SELECT id FROM users)',
      [email]
    );

    // Check if user already exists
    const [users] = await pool.execute(
      'SELECT id, first_name, email_verified FROM users WHERE email = ?',
      [email]
    );

    if (users.length > 0) {
      const user = users[0];
      
      if (user.email_verified) {
        return res.status(400).json({
          success: false,
          message: 'Email is already verified'
        });
      }

      // User exists but email not verified - send OTP for verification
      // Check if there's an existing unused OTP
      const [existingOtps] = await pool.execute(
        'SELECT id FROM email_verifications WHERE user_id = ? AND is_used = FALSE AND otp_expires_at > NOW()',
        [user.id]
      );

      // Comment out rate limiting for testing
      // if (existingOtps.length > 0) {
      //   return res.status(429).json({
      //     success: false,
      //     message: 'Please wait before requesting another OTP'
      //   });
      // }

      // Generate new OTP
      const otp = emailService.generateOTP();
      const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

      // Store OTP
      const otpId = uuidv4();
      await pool.execute(
        'INSERT INTO email_verifications (id, user_id, email, otp, otp_expires_at) VALUES (?, ?, ?, ?, ?)',
        [otpId, user.id, email, otp, otpExpiresAt]
      );

      // Send OTP email
      const emailResult = await emailService.sendOTPEmail(email, otp, user.first_name);

      if (!emailResult.success) {
        console.error('❌ Email sending failed:', emailResult.error);
        return res.status(500).json({
          success: false,
          message: 'Failed to send OTP. Please try again.'
        });
      }

      res.json({
        success: true,
        message: 'OTP sent successfully'
      });
    } else {
      // User doesn't exist - this is for pre-registration email verification
      // Check if there's an existing unused OTP for this email
      const [existingOtps] = await pool.execute(
        'SELECT id FROM email_verifications WHERE email = ? AND user_id IS NULL AND is_used = FALSE AND otp_expires_at > NOW()',
        [email]
      );

      // Comment out rate limiting for testing
      // if (existingOtps.length > 0) {
      //   return res.status(429).json({
      //     success: false,
      //     message: 'Please wait before requesting another OTP'
      //   });
      // }

      // Generate new OTP
      const otp = emailService.generateOTP();
      const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

      // Store OTP without user_id (pre-registration)
      const otpId = uuidv4();
      await pool.execute(
        'INSERT INTO email_verifications (id, user_id, email, otp, otp_expires_at) VALUES (?, NULL, ?, ?, ?)',
        [otpId, email, otp, otpExpiresAt]
      );

      // Send OTP email
      const emailResult = await emailService.sendOTPEmail(email, otp, 'User');

      if (!emailResult.success) {
        console.error('❌ Email sending failed:', emailResult.error);
        return res.status(500).json({
          success: false,
          message: 'Failed to send OTP. Please try again.'
        });
      }

      res.json({
        success: true,
        message: 'OTP sent successfully'
      });
    }

  } catch (error) {
    console.error('❌ Send OTP error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to send OTP. Please try again.'
    });
  }
};

// Send OTP for two-factor authentication (during login)
const sendLoginOTP = async (req, res) => {
  try {
    const { email } = req.body;

    // Find user
    const [users] = await pool.execute(
      'SELECT id, first_name, email_verified FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const user = users[0];

    if (!user.email_verified) {
      return res.status(400).json({
        success: false,
        message: 'Please verify your email first before logging in'
      });
    }

    // Check if there's an existing unused login OTP
    const [existingOtps] = await pool.execute(
      'SELECT id FROM login_otps WHERE user_id = ? AND is_used = FALSE AND otp_expires_at > NOW()',
      [user.id]
    );

    // Comment out rate limiting for testing
    // if (existingOtps.length > 0) {
    //   return res.status(429).json({
    //     success: false,
    //     message: 'Please wait before requesting another OTP'
    //   });
    // }

    // Generate new OTP
    const otp = emailService.generateOTP();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes for login OTP

    // Store login OTP
    const otpId = uuidv4();
    await pool.execute(
      'INSERT INTO login_otps (id, user_id, email, otp, otp_expires_at) VALUES (?, ?, ?, ?, ?)',
      [otpId, user.id, email, otp, otpExpiresAt]
    );

    // Send login OTP email
    const emailResult = await emailService.sendLoginOTPEmail(email, otp, user.first_name);

    if (!emailResult.success) {
      console.error('❌ Email sending failed:', emailResult.error);
      return res.status(500).json({
        success: false,
        message: 'Failed to send OTP. Please try again.'
      });
    }

    res.json({
      success: true,
      message: 'Login OTP sent successfully'
    });

  } catch (error) {
    console.error('❌ Send login OTP error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to send OTP. Please try again.'
    });
  }
};

// Verify OTP for email verification (during registration)
const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Find user
    const [users] = await pool.execute(
      'SELECT id, first_name FROM users WHERE email = ?',
      [email]
    );

    if (users.length > 0) {
      // User exists - verify OTP for existing user
      const user = users[0];

      // Find valid OTP
      const [otps] = await pool.execute(
        'SELECT id, otp, otp_expires_at FROM email_verifications WHERE user_id = ? AND email = ? AND is_used = FALSE AND otp_expires_at > NOW() ORDER BY created_at DESC LIMIT 1',
        [user.id, email]
      );

      if (otps.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired OTP'
        });
      }

      const otpRecord = otps[0];

      if (otpRecord.otp !== otp) {
        return res.status(400).json({
          success: false,
          message: 'Invalid OTP'
        });
      }

      // Mark OTP as used
      await pool.execute(
        'UPDATE email_verifications SET is_used = TRUE WHERE id = ?',
        [otpRecord.id]
      );

      // Mark user email as verified
      await pool.execute(
        'UPDATE users SET email_verified = TRUE WHERE id = ?',
        [user.id]
      );

      // Send welcome email
      emailService.sendWelcomeEmail(email, user.first_name).catch(error => {
        console.error('❌ Welcome email failed:', error.message);
      });

      res.json({
        success: true,
        message: 'Email verified successfully'
      });
    } else {
      // User doesn't exist - this is pre-registration verification
      // Find valid OTP without user_id
      const [otps] = await pool.execute(
        'SELECT id, otp, otp_expires_at FROM email_verifications WHERE user_id IS NULL AND email = ? AND is_used = FALSE AND otp_expires_at > NOW() ORDER BY created_at DESC LIMIT 1',
        [email]
      );

      if (otps.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired OTP'
        });
      }

      const otpRecord = otps[0];

      if (otpRecord.otp !== otp) {
        return res.status(400).json({
          success: false,
          message: 'Invalid OTP'
        });
      }

      // Mark OTP as used
      await pool.execute(
        'UPDATE email_verifications SET is_used = TRUE WHERE id = ?',
        [otpRecord.id]
      );

      res.json({
        success: true,
        message: 'Email verified successfully. You can now complete registration.'
      });
    }

  } catch (error) {
    console.error('❌ OTP verification error:', error.message);
    res.status(500).json({
      success: false,
      message: 'OTP verification failed. Please try again.'
    });
  }
};

// Verify OTP for two-factor authentication (during login)
const verifyLoginOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Find user
    const [users] = await pool.execute(
      'SELECT id, first_name, last_name, email, password_hash, role, is_active, email_verified FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const user = users[0];

    if (!user.email_verified) {
      return res.status(400).json({
        success: false,
        message: 'Please verify your email first before logging in'
      });
    }

    // Find valid login OTP
    const [otps] = await pool.execute(
      'SELECT id, otp, otp_expires_at FROM login_otps WHERE user_id = ? AND email = ? AND is_used = FALSE AND otp_expires_at > NOW() ORDER BY created_at DESC LIMIT 1',
      [user.id, email]
    );

    if (otps.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired OTP'
      });
    }

    const otpRecord = otps[0];

    if (otpRecord.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP'
      });
    }

    // Mark OTP as used
    await pool.execute(
      'UPDATE login_otps SET is_used = TRUE WHERE id = ?',
      [otpRecord.id]
    );

    // Generate tokens
    const tokens = jwtService.generateTokenPair(user);

    // Store refresh token
    const refreshTokenId = uuidv4();
    const refreshTokenExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

    await pool.execute(
      'INSERT INTO refresh_tokens (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)',
      [refreshTokenId, user.id, tokens.refreshToken, refreshTokenExpiresAt]
    );

    // Log successful login
    await pool.execute(
      'INSERT INTO audit_logs (id, user_id, action, details) VALUES (?, ?, ?, ?)',
      [uuidv4(), user.id, 'login_success', JSON.stringify({ method: '2fa', ip: req.ip })]
    );

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          firstName: user.first_name,
          lastName: user.last_name,
          email: user.email,
          role: user.role
        },
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken
      }
    });

  } catch (error) {
    console.error('❌ Login OTP verification error:', error.message);
    res.status(500).json({
      success: false,
      message: 'OTP verification failed. Please try again.'
    });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const [users] = await pool.execute(
      'SELECT id, first_name, last_name, email, password_hash, role, is_active, email_verified FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const user = users[0];

    if (!user.is_active) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated'
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate tokens
    const tokens = jwtService.generateTokenPair(user);

    // Store refresh token
    const refreshTokenId = uuidv4();
    const refreshTokenExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

    await pool.execute(
      'INSERT INTO refresh_tokens (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)',
      [refreshTokenId, user.id, tokens.refreshToken, refreshTokenExpiresAt]
    );

    // Update last login
    await pool.execute(
      'UPDATE users SET last_login = NOW() WHERE id = ?',
      [user.id]
    );

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          firstName: user.first_name,
          lastName: user.last_name,
          email: user.email,
          role: user.role,
          emailVerified: user.email_verified
        },
        tokens: {
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          expiresIn: tokens.expiresIn
        }
      }
    });

  } catch (error) {
    console.error('❌ Login error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Login failed. Please try again.'
    });
  }
};

// Refresh token
const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: 'Refresh token is required'
      });
    }

    // Verify refresh token
    const decoded = jwtService.verifyRefreshToken(refreshToken);

    // Check if refresh token exists in database
    const [tokens] = await pool.execute(
      'SELECT id, user_id, is_revoked FROM refresh_tokens WHERE token = ? AND expires_at > NOW()',
      [refreshToken]
    );

    if (tokens.length === 0 || tokens[0].is_revoked) {
      return res.status(401).json({
        success: false,
        message: 'Invalid refresh token'
      });
    }

    // Get user
    const [users] = await pool.execute(
      'SELECT id, first_name, last_name, email, role, is_active FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length === 0 || !users[0].is_active) {
      return res.status(401).json({
        success: false,
        message: 'User not found or inactive'
      });
    }

    const user = users[0];

    // Generate new tokens
    const newTokens = jwtService.generateTokenPair(user);

    // Revoke old refresh token
    await pool.execute(
      'UPDATE refresh_tokens SET is_revoked = TRUE WHERE id = ?',
      [tokens[0].id]
    );

    // Store new refresh token
    const newRefreshTokenId = uuidv4();
    const refreshTokenExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

    await pool.execute(
      'INSERT INTO refresh_tokens (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)',
      [newRefreshTokenId, user.id, newTokens.refreshToken, refreshTokenExpiresAt]
    );

    res.json({
      success: true,
      message: 'Token refreshed successfully',
      data: {
        user: {
          id: user.id,
          firstName: user.first_name,
          lastName: user.last_name,
          email: user.email,
          role: user.role
        },
        tokens: {
          accessToken: newTokens.accessToken,
          refreshToken: newTokens.refreshToken,
          expiresIn: newTokens.expiresIn
        }
      }
    });

  } catch (error) {
    console.error('❌ Token refresh error:', error.message);
    res.status(401).json({
      success: false,
      message: 'Token refresh failed'
    });
  }
};

// Logout user
const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (refreshToken) {
      // Revoke refresh token
      await pool.execute(
        'UPDATE refresh_tokens SET is_revoked = TRUE WHERE token = ?',
        [refreshToken]
      );
    }

    res.json({
      success: true,
      message: 'Logout successful'
    });

  } catch (error) {
    console.error('❌ Logout error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Logout failed'
    });
  }
};

// Request password reset
const requestPasswordReset = async (req, res) => {
  try {
    const { email } = req.body;

    // Find user
    const [users] = await pool.execute(
      'SELECT id, first_name FROM users WHERE email = ? AND is_active = TRUE',
      [email]
    );

    if (users.length === 0) {
      // Don't reveal if user exists or not
      return res.json({
        success: true,
        message: 'If the email exists, a password reset link has been sent.'
      });
    }

    const user = users[0];

    // Generate reset token
    const resetToken = uuidv4();
    const resetTokenExpiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    // Store reset token (you might want to create a separate table for this)
    // For now, we'll use the refresh_tokens table
    const resetTokenId = uuidv4();
    await pool.execute(
      'INSERT INTO refresh_tokens (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)',
      [resetTokenId, user.id, resetToken, resetTokenExpiresAt]
    );

    // Send password reset email
    const emailResult = await emailService.sendPasswordResetEmail(email, resetToken, user.first_name);

    if (!emailResult.success) {
      console.error('❌ Password reset email failed:', emailResult.error);
      return res.status(500).json({
        success: false,
        message: 'Failed to send password reset email. Please try again.'
      });
    }

    res.json({
      success: true,
      message: 'If the email exists, a password reset link has been sent.'
    });

  } catch (error) {
    console.error('❌ Password reset request error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Password reset request failed. Please try again.'
    });
  }
};

// Reset password
const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    // Find valid reset token
    const [tokens] = await pool.execute(
      'SELECT user_id FROM refresh_tokens WHERE token = ? AND expires_at > NOW() AND is_revoked = FALSE',
      [token]
    );

    if (tokens.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired reset token'
      });
    }

    const userId = tokens[0].user_id;

    // Hash new password
    const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Update password
    await pool.execute(
      'UPDATE users SET password_hash = ? WHERE id = ?',
      [passwordHash, userId]
    );

    // Revoke all refresh tokens for this user
    await pool.execute(
      'UPDATE refresh_tokens SET is_revoked = TRUE WHERE user_id = ?',
      [userId]
    );

    res.json({
      success: true,
      message: 'Password reset successful'
    });

  } catch (error) {
    console.error('❌ Password reset error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Password reset failed. Please try again.'
    });
  }
};

// Delete user account and all related data
const deleteUser = async (req, res) => {
  try {
    const userId = req.user.id; // From auth middleware
    const userEmail = req.user.email;

    console.log(`🗑️ Deleting user account: ${userEmail} (ID: ${userId})`);

    // Start transaction to ensure data consistency
    const connection = await pool.getConnection();
    await connection.beginTransaction();

    try {
      // 1. Delete email verification records (both with user_id and by email)
      const [emailVerificationResult] = await connection.execute(
        'DELETE FROM email_verifications WHERE user_id = ? OR email = ?',
        [userId, userEmail]
      );
      console.log(`✅ Deleted ${emailVerificationResult.affectedRows} email verification records`);

      // 2. Delete login OTP records
      const [loginOtpResult] = await connection.execute(
        'DELETE FROM login_otps WHERE user_id = ?',
        [userId]
      );
      console.log(`✅ Deleted ${loginOtpResult.affectedRows} login OTP records`);

      // 3. Delete refresh tokens
      const [refreshTokenResult] = await connection.execute(
        'DELETE FROM refresh_tokens WHERE user_id = ?',
        [userId]
      );
      console.log(`✅ Deleted ${refreshTokenResult.affectedRows} refresh token records`);

      // 4. Delete user sessions
      const [sessionResult] = await connection.execute(
        'DELETE FROM user_sessions WHERE user_id = ?',
        [userId]
      );
      console.log(`✅ Deleted ${sessionResult.affectedRows} user session records`);

      // 5. Delete KYC submissions
      const [kycResult] = await connection.execute(
        'DELETE FROM kyc_submissions WHERE user_id = ?',
        [userId]
      );
      console.log(`✅ Deleted ${kycResult.affectedRows} KYC submission records`);

      // 6. Delete audit logs
      const [auditResult] = await connection.execute(
        'DELETE FROM audit_logs WHERE user_id = ?',
        [userId]
      );
      console.log(`✅ Deleted ${auditResult.affectedRows} audit log records`);

      // 7. Finally, delete the user account
      const [userResult] = await connection.execute(
        'DELETE FROM users WHERE id = ?',
        [userId]
      );

      if (userResult.affectedRows === 0) {
        throw new Error('User not found');
      }

      console.log(`✅ Deleted user account: ${userEmail}`);

      // Commit transaction
      await connection.commit();

      res.json({
        success: true,
        message: 'Account deleted successfully. All your data has been permanently removed.',
        data: {
          deletedRecords: {
            emailVerifications: emailVerificationResult.affectedRows,
            loginOtps: loginOtpResult.affectedRows,
            refreshTokens: refreshTokenResult.affectedRows,
            sessions: sessionResult.affectedRows,
            kycSubmissions: kycResult.affectedRows,
            auditLogs: auditResult.affectedRows,
            user: userResult.affectedRows
          }
        }
      });

    } catch (error) {
      // Rollback transaction on error
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('❌ Delete user error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to delete account. Please try again.'
    });
  }
};

// Get user profile
const getUserProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const requestingUserId = req.user.id; // From JWT token

    // Check if user is requesting their own profile or is admin
    if (requestingUserId !== id && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied. You can only view your own profile.' 
      });
    }

    // Get user from database using direct query
    const [users] = await pool.execute(
      'SELECT id, first_name, last_name, email, phone, address, role, email_verified, is_active, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );

    if (users.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    const user = users[0];

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Error getting user profile:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
};

// Update user profile
const updateUserProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const requestingUserId = req.user.id; // From JWT token
    const updateData = req.body;

    // Check if user is updating their own profile or is admin
    if (requestingUserId !== id && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied. You can only update your own profile.' 
      });
    }

    // Only allow updating certain fields
    const allowedFields = ['first_name', 'last_name', 'phone', 'address', 'role'];
    const filteredUpdateData = {};
    
    allowedFields.forEach(field => {
      if (updateData[field] !== undefined) {
        filteredUpdateData[field] = updateData[field];
      }
    });

    if (Object.keys(filteredUpdateData).length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'No valid fields to update' 
      });
    }

    // Build dynamic UPDATE query
    const updateFields = Object.keys(filteredUpdateData).map(field => `${field} = ?`).join(', ');
    const updateValues = Object.values(filteredUpdateData);
    updateValues.push(id); // Add id for WHERE clause

    await pool.execute(
      `UPDATE users SET ${updateFields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      updateValues
    );

    // Get updated user data
    const [updatedUsers] = await pool.execute(
      'SELECT id, first_name, last_name, email, phone, address, role, email_verified, is_active, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );

    if (updatedUsers.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'User not found after update' 
      });
    }

    const updatedUser = updatedUsers[0];

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser
    });
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
};

module.exports = {
  register,
  sendOTP,
  sendLoginOTP,
  verifyOTP,
  verifyLoginOTP,
  login,
  refreshToken,
  logout,
  requestPasswordReset,
  resetPassword,
  deleteUser,
  getUserProfile,
  updateUserProfile
};

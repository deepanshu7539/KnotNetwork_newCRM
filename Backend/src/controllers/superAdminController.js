const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const { pool } = require('../config/database');
const jwtService = require('../services/jwtService');
const emailService = require('../services/emailService');
const IpLocationService = require('../services/ipLocationService');

// Super Admin Login
const superAdminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find super admin user
    const [users] = await pool.execute(
      'SELECT id, first_name, last_name, email, password_hash, is_super_admin FROM users WHERE email = ? AND is_super_admin = TRUE',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const user = users[0];

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate tokens
    const accessToken = jwtService.generateAccessToken(user.id, 'super_admin');
    const refreshToken = jwtService.generateRefreshToken(user.id, 'super_admin');

    // Store refresh token
    await pool.execute(
      'INSERT INTO refresh_tokens (id, user_id, token, expires_at, user_type) VALUES (?, ?, ?, ?, ?)',
      [uuidv4(), user.id, refreshToken, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), 'super_admin']
    );

    res.json({
      success: true,
      message: 'Super admin login successful',
      data: {
        user: {
          id: user.id,
          firstName: user.first_name,
          lastName: user.last_name,
          email: user.email,
          isSuperAdmin: user.is_super_admin
        },
        tokens: {
          accessToken,
          refreshToken
        }
      }
    });

  } catch (error) {
    console.error('❌ Super admin login error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Login failed. Please try again.'
    });
  }
};

// Send OTP for super admin two-factor authentication
const sendSuperAdminLoginOTP = async (req, res) => {
  try {
    const { email } = req.body;

    // Find super admin user
    const [users] = await pool.execute(
      'SELECT id, first_name FROM users WHERE email = ? AND is_super_admin = TRUE',
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Super admin not found'
      });
    }

    const user = users[0];

    // Generate new OTP
    const otp = emailService.generateOTP();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    // Store super admin login OTP
    const otpId = uuidv4();
    await pool.execute(
      'INSERT INTO super_admin_login_otps (id, user_id, email, otp, otp_expires_at) VALUES (?, ?, ?, ?, ?)',
      [otpId, user.id, email, otp, otpExpiresAt]
    );

    // Send OTP email
    const emailResult = await emailService.sendSuperAdminLoginOTPEmail(email, otp, user.first_name);

    if (!emailResult.success) {
      console.error('❌ Email sending failed:', emailResult.error);
      return res.status(500).json({
        success: false,
        message: 'Failed to send OTP. Please try again.'
      });
    }

    res.json({
      success: true,
      message: 'Super admin login OTP sent successfully'
    });

  } catch (error) {
    console.error('❌ Send super admin login OTP error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to send OTP. Please try again.'
    });
  }
};

// Verify OTP for super admin two-factor authentication
const verifySuperAdminLoginOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Find super admin user
    const [users] = await pool.execute(
      'SELECT id, first_name, last_name, email, is_super_admin FROM users WHERE email = ? AND is_super_admin = TRUE',
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Super admin not found'
      });
    }

    const user = users[0];

    // Verify OTP
    const [otps] = await pool.execute(
      'SELECT id FROM super_admin_login_otps WHERE user_id = ? AND otp = ? AND is_used = FALSE AND otp_expires_at > NOW()',
      [user.id, otp]
    );

    if (otps.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired OTP'
      });
    }

    // Mark OTP as used
    await pool.execute(
      'UPDATE super_admin_login_otps SET is_used = TRUE WHERE id = ?',
      [otps[0].id]
    );

    // Generate new tokens
    const accessToken = jwtService.generateAccessToken(user.id, 'super_admin');
    const refreshToken = jwtService.generateRefreshToken(user.id, 'super_admin');

    // Store refresh token
    await pool.execute(
      'INSERT INTO refresh_tokens (id, user_id, token, expires_at, user_type) VALUES (?, ?, ?, ?, ?)',
      [uuidv4(), user.id, refreshToken, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), 'super_admin']
    );

    res.json({
      success: true,
      message: 'Two-factor authentication successful',
      data: {
        user: {
          id: user.id,
          firstName: user.first_name,
          lastName: user.last_name,
          email: user.email,
          isSuperAdmin: user.is_super_admin
        },
        accessToken,
        refreshToken
      }
    });

  } catch (error) {
    console.error('❌ Verify super admin login OTP error:', error.message);
    res.status(500).json({
      success: false,
      message: 'OTP verification failed. Please try again.'
    });
  }
};

// Get all users (super admin only)
const getAllUsers = async (req, res) => {
  try {
    const [users] = await pool.execute(
      `SELECT 
        id, 
        first_name, 
        last_name, 
        email, 
        phone, 
        address, 
        email_verified, 
        is_super_admin,
        created_at,
        updated_at
       FROM users 
       ORDER BY created_at DESC`
    );

    res.json({
      success: true,
      data: {
        users: users.map(user => ({
          id: user.id,
          firstName: user.first_name,
          lastName: user.last_name,
          email: user.email,
          phone: user.phone,
          address: user.address,
          emailVerified: user.email_verified,
          isSuperAdmin: user.is_super_admin,
          createdAt: user.created_at,
          updatedAt: user.updated_at
        }))
      }
    });

  } catch (error) {
    console.error('❌ Get all users error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users'
    });
  }
};

// Get user by ID (super admin only)
const getUserById = async (req, res) => {
  try {
    const { userId } = req.params;

    const [users] = await pool.execute(
      `SELECT 
        id, 
        first_name, 
        last_name, 
        email, 
        phone, 
        address, 
        email_verified, 
        is_super_admin,
        created_at,
        updated_at
       FROM users 
       WHERE id = ?`,
      [userId]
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
      data: {
        user: {
          id: user.id,
          firstName: user.first_name,
          lastName: user.last_name,
          email: user.email,
          phone: user.phone,
          address: user.address,
          emailVerified: user.email_verified,
          isSuperAdmin: user.is_super_admin,
          createdAt: user.created_at,
          updatedAt: user.updated_at
        }
      }
    });

  } catch (error) {
    console.error('❌ Get user by ID error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user'
    });
  }
};

// Update user (super admin only)
const updateUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { firstName, lastName, email, phone, address, isSuperAdmin } = req.body;

    // Check if user exists
    const [existingUsers] = await pool.execute(
      'SELECT id FROM users WHERE id = ?',
      [userId]
    );

    if (existingUsers.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Update user
    await pool.execute(
      `UPDATE users 
       SET first_name = ?, last_name = ?, email = ?, phone = ?, address = ?, is_super_admin = ?, updated_at = NOW()
       WHERE id = ?`,
      [firstName, lastName, email, phone, address, isSuperAdmin, userId]
    );

    res.json({
      success: true,
      message: 'User updated successfully'
    });

  } catch (error) {
    console.error('❌ Update user error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to update user'
    });
  }
};

// Delete user (super admin only)
const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // Check if user exists
    const [existingUsers] = await pool.execute(
      'SELECT id FROM users WHERE id = ?',
      [userId]
    );

    if (existingUsers.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Delete user (cascade will handle related records)
    await pool.execute('DELETE FROM users WHERE id = ?', [userId]);

    res.json({
      success: true,
      message: 'User deleted successfully'
    });

  } catch (error) {
    console.error('❌ Delete user error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to delete user'
    });
  }
};

// Get system statistics (super admin only)
const getSystemStats = async (req, res) => {
  try {
    // Get total users count
    const [userCount] = await pool.execute('SELECT COUNT(*) as count FROM users');
    
    // Get verified users count
    const [verifiedUserCount] = await pool.execute('SELECT COUNT(*) as count FROM users WHERE email_verified = TRUE');
    
    // Get super admin count
    const [superAdminCount] = await pool.execute('SELECT COUNT(*) as count FROM users WHERE is_super_admin = TRUE');
    
    // Get recent registrations (last 7 days)
    const [recentRegistrations] = await pool.execute(
      'SELECT COUNT(*) as count FROM users WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)'
    );

    // Get KYC submissions count
    const [kycCount] = await pool.execute('SELECT COUNT(*) as count FROM kyc_submissions');

    res.json({
      success: true,
      data: {
        totalUsers: userCount[0].count,
        verifiedUsers: verifiedUserCount[0].count,
        superAdmins: superAdminCount[0].count,
        recentRegistrations: recentRegistrations[0].count,
        kycSubmissions: kycCount[0].count
      }
    });

  } catch (error) {
    console.error('❌ Get system stats error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch system statistics'
    });
  }
};

// Get audit logs (super admin only)
const getAuditLogs = async (req, res) => {
  try {
    const { page = 1, limit = 50 } = req.query;
    const numericPage = parseInt(page);
    const numericLimit = parseInt(limit);
    const offset = (numericPage - 1) * numericLimit;
    
    const [logs] = await pool.execute(
      `SELECT 
        al.id, 
        al.user_id, 
        al.action, 
        al.details, 
        al.ip_address, 
        al.user_agent, 
        al.created_at,
        u.first_name,
        u.last_name,
        u.email
       FROM audit_logs al
       LEFT JOIN users u ON al.user_id = u.id
       ORDER BY al.created_at DESC 
       LIMIT ${numericLimit} OFFSET ${offset}`
    );

    const [totalCount] = await pool.execute('SELECT COUNT(*) as count FROM audit_logs');

    // Process logs with location information
    const processedLogs = await Promise.all(logs.map(async (log) => {
      // Handle details field
      let details = null;
      if (log.details) {
        try {
          if (typeof log.details === 'string') {
            details = JSON.parse(log.details);
          } else {
            details = log.details;
          }
        } catch (error) {
          details = log.details;
        }
      }

      // Get location information
      let location = null;
      if (log.ip_address) {
        location = await IpLocationService.getLocationFromIP(log.ip_address);
      }

      return {
        id: log.id,
        userId: log.user_id,
        userName: log.first_name && log.last_name ? `${log.first_name} ${log.last_name}` : null,
        userEmail: log.email,
        action: log.action,
        details: details,
        ipAddress: log.ip_address,
        userAgent: log.user_agent,
        createdAt: log.created_at,
        location: location
      };
    }));

    res.json({
      success: true,
      data: {
        logs: processedLogs,
        pagination: {
          page: numericPage,
          limit: numericLimit,
          total: totalCount[0].count,
          totalPages: Math.ceil(totalCount[0].count / numericLimit)
        }
      }
    });

  } catch (error) {
    console.error('❌ Get audit logs error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch audit logs'
    });
  }
};

// Get IP location cache stats (super admin only)
const getIpLocationStats = async (req, res) => {
  try {
    const stats = IpLocationService.getCacheStats();
    
    res.json({
      success: true,
      data: {
        cacheSize: stats.cacheSize,
        requestCount: stats.requestCount,
        maxRequests: stats.maxRequests,
        remainingRequests: stats.remainingRequests,
        cacheUtilization: Math.round((stats.cacheSize / 100) * 100) // Assuming max 100 cached IPs
      }
    });

  } catch (error) {
    console.error('❌ Get IP location stats error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch IP location statistics'
    });
  }
};

module.exports = {
  superAdminLogin,
  sendSuperAdminLoginOTP,
  verifySuperAdminLoginOTP,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getSystemStats,
  getAuditLogs,
  getIpLocationStats
};

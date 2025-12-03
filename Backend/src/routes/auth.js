const express = require('express');
const rateLimit = require('express-rate-limit');
const authController = require('../controllers/authController');
const {
  validateRegistration,
  validateLogin,
  validateEmailVerification,
  validateOTPVerification,
  validatePasswordResetRequest,
  validatePasswordReset
} = require('../middlewares/validation');
const {
  authRateLimit,
  auditLog,
  authenticateToken
} = require('../middlewares/auth');

const router = express.Router();

// Test route to verify auth routes are loaded
router.get('/test', (req, res) => {
  res.json({ success: true, message: 'Auth routes are working' });
});

// Rate limiting for auth endpoints
const authLimiter = rateLimit(authRateLimit);

// Registration endpoint
router.post('/register',
  authLimiter,
  validateRegistration,
  auditLog('user_registration', 'user'),
  authController.register
);

// Send OTP for email verification (during registration)
router.post('/send-otp',
  validateEmailVerification,
  auditLog('send_otp', 'user'),
  authController.sendOTP
);

// Send OTP for two-factor authentication (during login)
router.post('/send-login-otp',
  validateEmailVerification,
  auditLog('send_login_otp', 'user'),
  authController.sendLoginOTP
);

// Verify OTP for email verification (during registration)
router.post('/verify-otp',
  validateOTPVerification,
  auditLog('verify_otp', 'user'),
  authController.verifyOTP
);

// Verify OTP for two-factor authentication (during login)
router.post('/verify-login-otp',
  validateOTPVerification,
  auditLog('verify_login_otp', 'user'),
  authController.verifyLoginOTP
);

// Login endpoint
router.post('/login',
  authLimiter,
  validateLogin,
  auditLog('user_login', 'user'),
  authController.login
);

// Refresh token endpoint
router.post('/refresh-token',
  auditLog('refresh_token', 'user'),
  authController.refreshToken
);

// Logout endpoint
router.post('/logout',
  auditLog('user_logout', 'user'),
  authController.logout
);

// Request password reset
router.post('/forgot-password',
  authLimiter,
  validatePasswordResetRequest,
  auditLog('password_reset_request', 'user'),
  authController.requestPasswordReset
);

// Reset password
router.post('/reset-password',
  authLimiter,
  validatePasswordReset,
  auditLog('password_reset', 'user'),
  authController.resetPassword
);

// Delete user account (requires authentication)
router.delete('/delete-account',
  authenticateToken,
  auditLog('delete_account', 'user'),
  authController.deleteUser
);

// Get user profile (requires authentication)
router.get('/profile/:id',
  authenticateToken,
  auditLog('get_user_profile', 'user'),
  authController.getUserProfile
);

// Update user profile (requires authentication)
router.put('/profile/:id',
  authenticateToken,
  auditLog('update_user_profile', 'user'),
  authController.updateUserProfile
);

module.exports = router;

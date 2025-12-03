const express = require('express');
const rateLimit = require('express-rate-limit');
const superAdminController = require('../controllers/superAdminController');
const {
  validateSuperAdminLogin,
  validateSuperAdminEmail,
  validateSuperAdminOTP,
  validateUserUpdate
} = require('../middlewares/validation');
const {
  authRateLimit,
  auditLog,
  authenticateSuperAdminToken
} = require('../middlewares/auth');
const IpLocationService = require('../services/ipLocationService');

const router = express.Router();

// Rate limiting for super admin endpoints
const superAdminLimiter = rateLimit({
  ...authRateLimit,
  max: 10 // Stricter rate limiting for super admin
});

// Super admin login endpoints
router.post('/login',
  superAdminLimiter,
  validateSuperAdminLogin,
  auditLog('super_admin_login', 'super_admin'),
  superAdminController.superAdminLogin
);

router.post('/send-login-otp',
  validateSuperAdminEmail, // Changed from validateSuperAdminLogin
  auditLog('send_super_admin_login_otp', 'super_admin'),
  superAdminController.sendSuperAdminLoginOTP
);

router.post('/verify-login-otp',
  validateSuperAdminOTP, // Changed from validateSuperAdminLogin
  auditLog('verify_super_admin_login_otp', 'super_admin'),
  superAdminController.verifySuperAdminLoginOTP
);

// Protected super admin routes (require authentication)
router.use(authenticateSuperAdminToken);

// User management
router.get('/users', 
  auditLog('get_all_users', 'super_admin'),
  superAdminController.getAllUsers
);

router.get('/users/:userId', 
  auditLog('get_user_by_id', 'super_admin'),
  superAdminController.getUserById
);

router.put('/users/:userId', 
  validateUserUpdate,
  auditLog('update_user', 'super_admin'),
  superAdminController.updateUser
);

router.delete('/users/:userId', 
  auditLog('delete_user', 'super_admin'),
  superAdminController.deleteUser
);

// System management
router.get('/stats', 
  auditLog('get_system_stats', 'super_admin'),
  superAdminController.getSystemStats
);

router.get('/audit-logs', 
  auditLog('get_audit_logs', 'super_admin'),
  superAdminController.getAuditLogs
);

router.get('/ip-location-stats', 
  auditLog('get_ip_location_stats', 'super_admin'),
  superAdminController.getIpLocationStats
);

module.exports = router;

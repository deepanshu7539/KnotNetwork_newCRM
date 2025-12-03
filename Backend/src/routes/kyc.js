const express = require('express');
const rateLimit = require('express-rate-limit');
const kycController = require('../controllers/kycController');
const { validateKYCSubmission } = require('../middlewares/validation');
const { authRateLimit, auditLog, authenticateToken, authenticateSuperAdminToken } = require('../middlewares/auth');

const router = express.Router();

// Rate limiting for KYC endpoints
const kycLimiter = rateLimit({
  ...authRateLimit,
  max: 5 // Limit KYC submissions
});

// Submit KYC form (protected endpoint - requires user authentication)
router.post('/submit',
  authenticateToken, // Add authentication middleware
  kycLimiter,
  validateKYCSubmission,
  auditLog('kyc_submission', 'user'),
  kycController.submitKYC
);

// Get user's own KYC submissions (protected endpoint)
router.get('/my-submissions',
  authenticateToken,
  auditLog('get_user_kyc_submissions', 'user'),
  kycController.getUserKYCSubmissions
);

// Get user's specific KYC submission (protected endpoint)
router.get('/my-submissions/:submissionId',
  authenticateToken,
  auditLog('get_user_kyc_submission', 'user'),
  kycController.getUserKYCSubmissionById
);

// Protected routes (require super admin authentication)
router.use(authenticateSuperAdminToken);

// Get all KYC submissions
router.get('/submissions',
  auditLog('get_kyc_submissions', 'super_admin'),
  kycController.getKYCSubmissions
);

// Get KYC submission by ID
router.get('/submissions/:submissionId',
  auditLog('get_kyc_submission_by_id', 'super_admin'),
  kycController.getKYCSubmissionById
);

// Update KYC submission status
router.put('/submissions/:submissionId/status',
  auditLog('update_kyc_status', 'super_admin'),
  kycController.updateKYCStatus
);

module.exports = router;

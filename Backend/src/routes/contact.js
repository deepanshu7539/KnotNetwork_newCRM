const express = require('express');
const rateLimit = require('express-rate-limit');
const contactController = require('../controllers/contactController');
const { validateContactSubmission } = require('../middlewares/validation');
const { authRateLimit, auditLog, authenticateToken, authenticateSuperAdminToken } = require('../middlewares/auth');

const router = express.Router();

// Rate limiting for contact endpoints
const contactLimiter = rateLimit({
  ...authRateLimit,
  max: 3 // Limit contact submissions to 3 per window
});

// Submit contact form (public endpoint)
router.post('/submit',
  contactLimiter,
  validateContactSubmission,
  auditLog('contact_submission', 'user'),
  contactController.submitContact
);

// Protected routes (require super admin authentication)
router.use(authenticateSuperAdminToken);

// Get all contact submissions
router.get('/submissions',
  auditLog('get_contact_submissions', 'super_admin'),
  contactController.getContactSubmissions
);

// Get contact submission by ID
router.get('/submissions/:submissionId',
  auditLog('get_contact_submission_by_id', 'super_admin'),
  contactController.getContactSubmissionById
);

// Update contact submission status
router.put('/submissions/:submissionId/status',
  auditLog('update_contact_status', 'super_admin'),
  contactController.updateContactStatus
);

module.exports = router;

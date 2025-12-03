const express = require('express');
const rateLimit = require('express-rate-limit');
const msaController = require('../controllers/msaController');
const { validateMSASubmission } = require('../middlewares/validation');
const { authRateLimit, auditLog, authenticateToken, authenticateSuperAdminToken } = require('../middlewares/auth');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Rate limiting for MSA endpoints
const msaLimiter = rateLimit({
  ...authRateLimit,
  max: 5 // Limit MSA submissions
});

// Optional authentication middleware
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authenticateToken(req, res, next);
  } else {
    req.user = null;
    next();
  }
};

// Submit MSA form (with optional authentication)
router.post('/submit',
  optionalAuth,
  msaLimiter,
  validateMSASubmission,
  msaController.submitMSA
);

// Signature image route (public access for displaying images) - MUST be before auth middleware
router.get('/signature/:filename', (req, res) => {
  console.log('🖼️ Signature route hit:', req.params.filename);
  
  const { filename } = req.params;
  
  // Set CORS headers first - more explicit
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Credentials', 'false');
  res.header('Access-Control-Expose-Headers', 'Content-Type');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    console.log('🔍 Handling OPTIONS preflight request');
    return res.status(200).end();
  }
  
  // Validate filename to prevent directory traversal
  if (!filename || filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    console.log('❌ Invalid filename:', filename);
    return res.status(400).json({
      success: false,
      message: "Invalid filename"
    });
  }

  const uploadsDir = path.join(__dirname, '../../uploads/msa-signatures');
  const filepath = path.join(uploadsDir, filename);
  
  console.log('🔍 Looking for file at:', filepath);
  console.log('🔍 File exists:', fs.existsSync(filepath));

  if (!fs.existsSync(filepath)) {
    console.log('❌ File not found:', filepath);
    return res.status(404).json({
      success: false,
      message: "Signature image not found"
    });
  }

  // Set appropriate content type
  const ext = path.extname(filename).toLowerCase();
  const contentTypes = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.webp': 'image/webp'
  };

  const contentType = contentTypes[ext] || 'application/octet-stream';
  res.setHeader('Content-Type', contentType);
  res.setHeader('Cache-Control', 'public, max-age=31536000'); // Cache for 1 year
  
  console.log('✅ Serving file:', filename, 'with content type:', contentType);
  res.sendFile(filepath);
});

// Get user's own MSA submissions (requires user authentication)
router.get('/my-submissions',
  authenticateToken,
  msaController.getMyMSASubmissions
);

// Protected routes (require super admin authentication) - AFTER public routes
router.use(authenticateSuperAdminToken);

// Get all MSA submissions
router.get('/submissions',
  auditLog('get_msa_submissions', 'super_admin'),
  msaController.getMSASubmissions
);

// Get MSA submission by ID
router.get('/:id',
  auditLog('get_msa_submission_by_id', 'super_admin'),
  msaController.getMSASubmission
);

// Update MSA submission status
router.put('/:id/status',
  auditLog('update_msa_status', 'super_admin'),
  msaController.updateMSAStatus
);

module.exports = router;

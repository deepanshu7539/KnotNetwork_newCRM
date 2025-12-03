const { v4: uuidv4 } = require("uuid");
const { pool } = require("../config/database");
const emailService = require("../services/emailService");
const fs = require("fs");
const path = require("path");

// Ensure uploads directory exists
const ensureUploadsDir = () => {
  const uploadsDir = path.join(__dirname, "../../uploads/msa-signatures");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  return uploadsDir;
};

// Save multiple signature images to file system
const saveSignatureImages = (signatureData, msaId, userId = null, signatureType = 'signature') => {
  try {
    if (!signatureData || !signatureData.startsWith('data:image/')) {
      return null;
    }

    const uploadsDir = ensureUploadsDir();
    const base64Data = signatureData.replace(/^data:image\/[a-z]+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');
    
    const timestamp = Date.now();
    const filename = `msa-signature-user-${userId || 'anonymous'}-${msaId}-${signatureType}-${timestamp}.png`;
    const filepath = path.join(uploadsDir, filename);
    
    fs.writeFileSync(filepath, buffer);
    return filename;
  } catch (error) {
    return null;
  }
};

// Submit MSA form
const submitMSA = async (req, res) => {
  try {
    const {
      customer_name,
      registered_at,
      company_type,
      address_1,
      address_2,
      city,
      state,
      zip,
      country,
      phone_number,
      email,
      witness_customer_name,
      witness_signed,
      witness_by,
      witness_title,
      witness_date,
      signature,
      agreeToTerms,
      signatures
    } = req.body;

    const userId = req.user?.id || null;
    const userEmail = req.user?.email || null;
    const msaId = uuidv4();

    // Save signature images to file system
    let signatureFilenames = {
      drawn: null,
      uploaded: null,
      active: null
    };

    // Process drawn signature
    if (signatures?.drawn) {
      const drawnFilename = saveSignatureImages(signatures.drawn, msaId, userId, 'drawn');
      if (drawnFilename) {
        signatureFilenames.drawn = drawnFilename;
      }
    }

    // Process uploaded signature
    if (signatures?.uploaded) {
      const uploadedFilename = saveSignatureImages(signatures.uploaded, msaId, userId, 'uploaded');
      if (uploadedFilename) {
        signatureFilenames.uploaded = uploadedFilename;
      }
    }

    // Process active signature (the one currently selected)
    if (signature) {
      const activeFilename = saveSignatureImages(signature, msaId, userId, 'active');
      if (activeFilename) {
        signatureFilenames.active = activeFilename;
      }
    }

    // Store signature filenames as JSON in database
    const signatureData = JSON.stringify(signatureFilenames);

    // Insert into database
    const [result] = await pool.execute(
      `INSERT INTO msa_submissions (
        id, user_id, customer_name, registered_at, company_type,
        address_1, address_2, city, state, zip, country,
        phone_number, email, witness_customer_name, witness_signed,
        witness_by, witness_title, witness_date, signature, agree_to_terms
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        msaId,
        userId,
        customer_name,
        registered_at,
        company_type,
        address_1,
        address_2 || null,
        city,
        state,
        zip,
        country,
        phone_number,
        email,
        witness_customer_name,
        witness_signed || null,
        witness_by,
        witness_title,
        witness_date,
        signatureData,
        agreeToTerms || false
      ]
    );

    // Send email notifications
    try {
      await emailService.sendMSANotificationEmail({
        customer_name,
        email,
        submissionId: msaId,
        userId: userId
      });

      await emailService.sendMSAConfirmationEmail({
        customer_name,
        email,
        submissionId: msaId
      });
    } catch (emailError) {
      // Email sending failed, but don't fail the submission
    }

    res.status(200).json({
      success: true,
      message: "MSA form submitted successfully",
      submissionId: msaId,
      userId: userId
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to submit MSA form",
      error: error.message
    });
  }
};

// Get all MSA submissions (for admin)
const getMSASubmissions = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;

    // Check if table exists first
    try {
      const [tableCheck] = await pool.execute("SHOW TABLES LIKE 'msa_submissions'");
      if (tableCheck.length === 0) {
        return res.status(500).json({
          success: false,
          message: "Database table not found. Please contact administrator.",
          error: "Table msa_submissions does not exist"
        });
      }
    } catch (tableError) {
      return res.status(500).json({
        success: false,
        message: "Database error occurred.",
        error: tableError.message
      });
    }

    // Convert to integers explicitly
    const limitInt = parseInt(limit, 10);
    const offsetInt = parseInt(offset, 10);
    
    // Build query with LIMIT and OFFSET as direct values (not prepared statement parameters)
    let query = "SELECT * FROM msa_submissions";
    let params = [];

    if (status) {
      query += " WHERE status = ?";
      params.push(status);
    }

    query += ` ORDER BY submitted_at DESC LIMIT ${limitInt} OFFSET ${offsetInt}`;

    const [rows] = await pool.execute(query, params);

    // Add signature data URLs to each submission
    const submissionsWithDataUrls = rows.map(submission => {
      if (submission.signature) {
        try {
          const signatureData = JSON.parse(submission.signature);
          
          // Create data URLs for both drawn and uploaded signatures
          if (signatureData.drawn) {
            const drawnPath = path.join(__dirname, '../../uploads/msa-signatures', signatureData.drawn);
            if (fs.existsSync(drawnPath)) {
              const imageBuffer = fs.readFileSync(drawnPath);
              const base64 = imageBuffer.toString('base64');
              const ext = path.extname(signatureData.drawn).toLowerCase();
              const mimeType = ext === '.png' ? 'image/png' : 
                             ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 
                             ext === '.gif' ? 'image/gif' : 'image/webp';
              submission.drawnSignatureDataUrl = `data:${mimeType};base64,${base64}`;
            }
          }
          
          if (signatureData.uploaded) {
            const uploadedPath = path.join(__dirname, '../../uploads/msa-signatures', signatureData.uploaded);
            if (fs.existsSync(uploadedPath)) {
              const imageBuffer = fs.readFileSync(uploadedPath);
              const base64 = imageBuffer.toString('base64');
              const ext = path.extname(signatureData.uploaded).toLowerCase();
              const mimeType = ext === '.png' ? 'image/png' : 
                             ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 
                             ext === '.gif' ? 'image/gif' : 'image/webp';
              submission.uploadedSignatureDataUrl = `data:${mimeType};base64,${base64}`;
            }
          }
          
          // Set the active signature data URL
          if (signatureData.active) {
            const activePath = path.join(__dirname, '../../uploads/msa-signatures', signatureData.active);
            if (fs.existsSync(activePath)) {
              const imageBuffer = fs.readFileSync(activePath);
              const base64 = imageBuffer.toString('base64');
              const ext = path.extname(signatureData.active).toLowerCase();
              const mimeType = ext === '.png' ? 'image/png' : 
                             ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 
                             ext === '.gif' ? 'image/gif' : 'image/webp';
              submission.signatureDataUrl = `data:${mimeType};base64,${base64}`;
            }
          }
        } catch (e) {
          // Handle legacy format or invalid JSON
          if (submission.signature && !submission.signature.startsWith('{')) {
            const signaturePath = path.join(__dirname, '../../uploads/msa-signatures', submission.signature);
            if (fs.existsSync(signaturePath)) {
              const imageBuffer = fs.readFileSync(signaturePath);
              const base64 = imageBuffer.toString('base64');
              const ext = path.extname(submission.signature).toLowerCase();
              const mimeType = ext === '.png' ? 'image/png' : 
                             ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 
                             ext === '.gif' ? 'image/gif' : 'image/webp';
              submission.signatureDataUrl = `data:${mimeType};base64,${base64}`;
            }
          }
        }
      }
      
      return submission;
    });

    res.status(200).json({
      success: true,
      data: submissionsWithDataUrls,
      pagination: {
        page: parseInt(page, 10),
        limit: limitInt,
        total: rows.length
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch MSA submissions",
      error: error.message
    });
  }
};

// Get MSA submission by ID
const getMSASubmission = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [rows] = await pool.execute(
      'SELECT * FROM msa_submissions WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "MSA submission not found"
      });
    }

    const submission = rows[0];
    
    // Add signature data URL if signature exists
    if (submission.signature) {
      try {
        const signatureData = JSON.parse(submission.signature);
        if (signatureData.active) {
          const signaturePath = path.join(__dirname, '../../uploads/msa-signatures', signatureData.active);
          if (fs.existsSync(signaturePath)) {
            const imageBuffer = fs.readFileSync(signaturePath);
            const base64 = imageBuffer.toString('base64');
            const ext = path.extname(signatureData.active).toLowerCase();
            const mimeType = ext === '.png' ? 'image/png' : 
                           ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 
                           ext === '.gif' ? 'image/gif' : 'image/webp';
            submission.signatureDataUrl = `data:${mimeType};base64,${base64}`;
          }
        }
      } catch (e) {
        // Handle legacy format or invalid JSON
        if (submission.signature && !submission.signature.startsWith('{')) {
          const signaturePath = path.join(__dirname, '../../uploads/msa-signatures', submission.signature);
          if (fs.existsSync(signaturePath)) {
            const imageBuffer = fs.readFileSync(signaturePath);
            const base64 = imageBuffer.toString('base64');
            const ext = path.extname(submission.signature).toLowerCase();
            const mimeType = ext === '.png' ? 'image/png' : 
                           ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 
                           ext === '.gif' ? 'image/gif' : 'image/webp';
            submission.signatureDataUrl = `data:${mimeType};base64,${base64}`;
          }
        }
      }
    }

    res.status(200).json({
      success: true,
      data: submission
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch MSA submission",
      error: error.message
    });
  }
};

// Update MSA submission status
const updateMSAStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, reviewNotes } = req.body;
    const reviewedBy = req.user?.id;

    await pool.execute(
      `UPDATE msa_submissions 
       SET status = ?, reviewed_at = CURRENT_TIMESTAMP, reviewed_by = ?, review_notes = ?
       WHERE id = ?`,
      [status, reviewedBy, reviewNotes, id]
    );

    res.status(200).json({
      success: true,
      message: "MSA submission status updated successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update MSA submission status",
      error: error.message
    });
  }
};

// Get signature image
const getSignatureImage = async (req, res) => {
  try {
    const { filename } = req.params;
    
    // Validate filename to prevent directory traversal
    if (!filename || filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
      return res.status(400).json({
        success: false,
        message: "Invalid filename"
      });
    }

    const uploadsDir = path.join(__dirname, "../../uploads/msa-signatures");
    const filepath = path.join(uploadsDir, filename);

    if (!fs.existsSync(filepath)) {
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
    res.sendFile(filepath);

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to serve signature image",
      error: error.message
    });
  }
};

// Get user's own MSA submissions
const getMyMSASubmissions = async (req, res) => {
  try {
    const userId = req.user?.id;
    
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    const [rows] = await pool.execute(
      'SELECT * FROM msa_submissions WHERE user_id = ? ORDER BY submitted_at DESC',
      [userId]
    );

    res.status(200).json({
      success: true,
      data: rows
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch your MSA submissions",
      error: error.message
    });
  }
};

module.exports = {
  submitMSA,
  getMSASubmissions,
  getMSASubmission,
  updateMSAStatus,
  getSignatureImage,
  getMyMSASubmissions
};

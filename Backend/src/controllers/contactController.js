const { v4: uuidv4 } = require('uuid');
const { pool } = require('../config/database');
const emailService = require('../services/emailService');

// Submit contact form
const submitContact = async (req, res) => {
  try {
    const {
      user_name,
      user_email,
      user_phone,
      subject,
      message
    } = req.body;

    // Get user ID from authenticated user (if available)
    const userId = req.user?.id || null;

    // Create contact submission
    const contactId = uuidv4();
    await pool.execute(
      `INSERT INTO contact_submissions (
        id, user_id, user_name, user_email, user_phone, subject, message
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [contactId, userId, user_name, user_email, user_phone, subject, message]
    );

    // Send email notification
    const emailData = {
      user_name,
      user_email,
      user_phone,
      subject,
      message,
      submissionId: contactId,
      submittedAt: new Date().toLocaleString()
    };

    const emailResult = await emailService.sendContactNotificationEmail(emailData);

    if (!emailResult.success) {
      // Continue anyway - don't fail the submission
    }

    res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully! We will get back to you soon.',
      data: {
        submissionId: contactId,
        status: 'new'
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to submit contact form. Please try again.'
    });
  }
};

// Get contact submissions (for super admin)
const getContactSubmissions = async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const offset = (page - 1) * limit;

    // First, let's check if the table exists and has data
    const [tableCheck] = await pool.execute("SHOW TABLES LIKE 'contact_submissions'");
    if (tableCheck.length === 0) {
      return res.json({
        success: true,
        data: {
          submissions: [],
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: 0,
            totalPages: 0
          }
        }
      });
    }

    // Build query without parameters first
    let baseQuery = `
      SELECT 
        c.id, c.user_id, c.user_name, c.user_email, c.user_phone,
        c.subject, c.message, c.status, c.submitted_at, c.responded_at,
        c.responded_by, c.response_notes,
        COALESCE(u.first_name, '') as first_name, 
        COALESCE(u.last_name, '') as last_name, 
        COALESCE(u.email, '') as user_email_from_db
      FROM contact_submissions c
      LEFT JOIN users u ON c.user_id = u.id
    `;

    // Add WHERE clause if status filter is applied
    if (status && status !== 'all') {
      baseQuery += ` WHERE c.status = '${status}'`;
    }

    // Add ORDER BY and LIMIT/OFFSET
    const finalQuery = `${baseQuery} ORDER BY c.submitted_at DESC LIMIT ${parseInt(limit)} OFFSET ${parseInt(offset)}`;

    const [submissions] = await pool.execute(finalQuery);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as count FROM contact_submissions';
    if (status && status !== 'all') {
      countQuery += ` WHERE status = '${status}'`;
    }
    const [countResult] = await pool.execute(countQuery);

    res.json({
      success: true,
      data: {
        submissions: submissions.map(submission => ({
          id: submission.id,
          userId: submission.user_id,
          user: submission.user_id ? {
            firstName: submission.first_name,
            lastName: submission.last_name,
            email: submission.user_email_from_db
          } : null,
          userName: submission.user_name,
          userEmail: submission.user_email,
          userPhone: submission.user_phone,
          subject: submission.subject,
          message: submission.message,
          status: submission.status,
          submittedAt: submission.submitted_at,
          respondedAt: submission.responded_at,
          respondedBy: submission.responded_by,
          responseNotes: submission.response_notes
        })),
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: countResult[0].count,
          totalPages: Math.ceil(countResult[0].count / limit)
        }
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact submissions'
    });
  }
};

// Get contact submission by ID
const getContactSubmissionById = async (req, res) => {
  try {
    const { submissionId } = req.params;

    const [submissions] = await pool.execute(
      `SELECT 
        c.*, u.first_name, u.last_name, u.email as user_email_from_db
       FROM contact_submissions c
       LEFT JOIN users u ON c.user_id = u.id
       WHERE c.id = ?`,
      [submissionId]
    );

    if (submissions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found'
      });
    }

    const submission = submissions[0];

    res.json({
      success: true,
      data: {
        submission: {
          id: submission.id,
          userId: submission.user_id,
          user: submission.user_id ? {
            firstName: submission.first_name,
            lastName: submission.last_name,
            email: submission.user_email_from_db
          } : null,
          userName: submission.user_name,
          userEmail: submission.user_email,
          userPhone: submission.user_phone,
          subject: submission.subject,
          message: submission.message,
          status: submission.status,
          submittedAt: submission.submitted_at,
          respondedAt: submission.responded_at,
          respondedBy: submission.responded_by,
          responseNotes: submission.response_notes
        }
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact submission'
    });
  }
};

// Update contact submission status
const updateContactStatus = async (req, res) => {
  try {
    const { submissionId } = req.params;
    const { status, responseNotes } = req.body;
    const responderId = req.user.id;

    // Check if submission exists
    const [submissions] = await pool.execute(
      'SELECT id FROM contact_submissions WHERE id = ?',
      [submissionId]
    );

    if (submissions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found'
      });
    }

    // Update submission
    await pool.execute(
      `UPDATE contact_submissions 
       SET status = ?, response_notes = ?, responded_by = ?, responded_at = NOW()
       WHERE id = ?`,
      [status, responseNotes, responderId, submissionId]
    );

    res.json({
      success: true,
      message: 'Contact submission status updated successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update contact submission status'
    });
  }
};

module.exports = {
  submitContact,
  getContactSubmissions,
  getContactSubmissionById,
  updateContactStatus
};

const { v4: uuidv4 } = require('uuid');
const { pool } = require('../config/database');
const emailService = require('../services/emailService');

// Submit KYC form
const submitKYC = async (req, res) => {
  try {
    const {
      dba_name,
      business_type,
      customer_legal_name,
      state_country,
      year_of_incorporation,
      federal_tax_number,
      physical_address,
      billing_address,
      parent_company_address,
      website,
      social_media,
      owners_info,
      compliance_contact_name,
      compliance_contact_email,
      compliance_contact_phone,
      operations_contact_name,
      operations_contact_email,
      operations_contact_phone,
      services_provided,
      business_served,
      telemarketing,
      auto_dialed,
      additional_details
    } = req.body;

    // Get user ID from authenticated user (if available)
    const userId = req.user?.id || null;

    // Create KYC submission
    const kycId = uuidv4();
    await pool.execute(
      `INSERT INTO kyc_submissions (
        id, user_id, dba_name, business_type, customer_legal_name, 
        state_country, year_of_incorporation, federal_tax_number, 
        physical_address, billing_address, parent_company_address, 
        website, social_media, owners_info, compliance_contact_name, 
        compliance_contact_email, compliance_contact_phone, 
        operations_contact_name, operations_contact_email, 
        operations_contact_phone, services_provided, business_served, 
        telemarketing, auto_dialed, additional_details, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [
        kycId, userId, dba_name, business_type, customer_legal_name,
        state_country, year_of_incorporation, federal_tax_number,
        physical_address, billing_address, parent_company_address,
        website, social_media, owners_info, compliance_contact_name,
        compliance_contact_email, compliance_contact_phone,
        operations_contact_name, operations_contact_email,
        operations_contact_phone, services_provided, business_served,
        telemarketing, auto_dialed, additional_details
      ]
    );

    // Send email notification
    const emailData = {
      dba_name,
      business_type,
      customer_legal_name,
      state_country,
      year_of_incorporation,
      federal_tax_number,
      physical_address,
      billing_address,
      parent_company_address,
      website,
      social_media,
      owners_info,
      compliance_contact_name,
      compliance_contact_email,
      compliance_contact_phone,
      operations_contact_name,
      operations_contact_email,
      operations_contact_phone,
      services_provided,
      business_served,
      telemarketing,
      auto_dialed,
      additional_details,
      submissionId: kycId,
      submittedAt: new Date().toLocaleString()
    };

    const emailResult = await emailService.sendKYCNotificationEmail(emailData);

    if (!emailResult.success) {
      console.error('❌ KYC email notification failed:', emailResult.error);
      // Continue anyway - don't fail the submission
    }

    res.status(201).json({
      success: true,
      message: 'KYC form submitted successfully! We will review your information and contact you within 2-3 business days.',
      data: {
        submissionId: kycId,
        status: 'pending'
      }
    });

  } catch (error) {
    console.error('❌ KYC submission error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to submit KYC form. Please try again.'
    });
  }
};

// Get KYC submissions (for super admin)
const getKYCSubmissions = async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const numericPage = parseInt(page);
    const numericLimit = parseInt(limit);
    const offset = (numericPage - 1) * numericLimit;

    let query = `
      SELECT 
        k.id, k.user_id, k.dba_name, k.business_type, k.customer_legal_name,
        k.state_country, k.year_of_incorporation, k.federal_tax_number,
        k.physical_address, k.billing_address, k.parent_company_address,
        k.website, k.social_media, k.owners_info, k.compliance_contact_name,
        k.compliance_contact_email, k.compliance_contact_phone,
        k.operations_contact_name, k.operations_contact_email,
        k.operations_contact_phone, k.services_provided, k.business_served,
        k.telemarketing, k.auto_dialed, k.additional_details,
        k.status, k.submitted_at, k.reviewed_at, k.reviewed_by, k.review_notes,
        u.first_name, u.last_name, u.email as user_email
      FROM kyc_submissions k
      LEFT JOIN users u ON k.user_id = u.id
    `;

    const queryParams = [];

    if (status) {
      query += ' WHERE k.status = ?';
      queryParams.push(status);
    }

    query += ` ORDER BY k.submitted_at DESC LIMIT ${numericLimit} OFFSET ${offset}`;

    const [submissions] = await pool.execute(query, queryParams);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as count FROM kyc_submissions';
    if (status) {
      countQuery += ' WHERE status = ?';
    }
    const [countResult] = await pool.execute(countQuery, status ? [status] : []);

    res.json({
      success: true,
      data: {
        submissions: submissions.map(sub => ({
          id: sub.id,
          userId: sub.user_id,
          user: sub.user_id ? {
            firstName: sub.first_name,
            lastName: sub.last_name,
            email: sub.user_email
          } : null,
          dbaName: sub.dba_name,
          businessType: sub.business_type,
          customerLegalName: sub.customer_legal_name,
          stateCountry: sub.state_country,
          yearOfIncorporation: sub.year_of_incorporation,
          federalTaxNumber: sub.federal_tax_number,
          physicalAddress: sub.physical_address,
          billingAddress: sub.billing_address,
          parentCompanyAddress: sub.parent_company_address,
          website: sub.website,
          socialMedia: sub.social_media,
          ownersInfo: sub.owners_info,
          complianceContact: {
            name: sub.compliance_contact_name,
            email: sub.compliance_contact_email,
            phone: sub.compliance_contact_phone
          },
          operationsContact: {
            name: sub.operations_contact_name,
            email: sub.operations_contact_email,
            phone: sub.operations_contact_phone
          },
          servicesProvided: sub.services_provided,
          businessServed: sub.business_served,
          telemarketing: sub.telemarketing,
          autoDialed: sub.auto_dialed,
          additionalDetails: sub.additional_details,
          status: sub.status,
          submittedAt: sub.submitted_at,
          reviewedAt: sub.reviewed_at,
          reviewedBy: sub.reviewed_by,
          reviewNotes: sub.review_notes
        })),
        pagination: {
          page: numericPage,
          limit: numericLimit,
          total: countResult[0].count,
          totalPages: Math.ceil(countResult[0].count / numericLimit)
        }
      }
    });

  } catch (error) {
    console.error('❌ Get KYC submissions error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch KYC submissions'
    });
  }
};

// Get KYC submission by ID
const getKYCSubmissionById = async (req, res) => {
  try {
    const { submissionId } = req.params;

    const [submissions] = await pool.execute(
      `SELECT 
        k.*, u.first_name, u.last_name, u.email as user_email
       FROM kyc_submissions k
       LEFT JOIN users u ON k.user_id = u.id
       WHERE k.id = ?`,
      [submissionId]
    );

    if (submissions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'KYC submission not found'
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
            email: submission.user_email
          } : null,
          dbaName: submission.dba_name,
          businessType: submission.business_type,
          customerLegalName: submission.customer_legal_name,
          stateCountry: submission.state_country,
          yearOfIncorporation: submission.year_of_incorporation,
          federalTaxNumber: submission.federal_tax_number,
          physicalAddress: submission.physical_address,
          billingAddress: submission.billing_address,
          parentCompanyAddress: submission.parent_company_address,
          website: submission.website,
          socialMedia: submission.social_media,
          ownersInfo: submission.owners_info,
          complianceContact: {
            name: submission.compliance_contact_name,
            email: submission.compliance_contact_email,
            phone: submission.compliance_contact_phone
          },
          operationsContact: {
            name: submission.operations_contact_name,
            email: submission.operations_contact_email,
            phone: submission.operations_contact_phone
          },
          servicesProvided: submission.services_provided,
          businessServed: submission.business_served,
          telemarketing: submission.telemarketing,
          autoDialed: submission.auto_dialed,
          additionalDetails: submission.additional_details,
          status: submission.status,
          submittedAt: submission.submitted_at,
          reviewedAt: submission.reviewed_at,
          reviewedBy: submission.reviewed_by,
          reviewNotes: submission.review_notes
        }
      }
    });

  } catch (error) {
    console.error('❌ Get KYC submission by ID error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch KYC submission'
    });
  }
};

// Update KYC submission status (for super admin)
const updateKYCStatus = async (req, res) => {
  try {
    const { submissionId } = req.params;
    const { status, reviewNotes } = req.body;
    const reviewerId = req.user.id;

    // Check if submission exists
    const [submissions] = await pool.execute(
      'SELECT id FROM kyc_submissions WHERE id = ?',
      [submissionId]
    );

    if (submissions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'KYC submission not found'
      });
    }

    // Update submission
    await pool.execute(
      `UPDATE kyc_submissions 
       SET status = ?, review_notes = ?, reviewed_by = ?, reviewed_at = NOW()
       WHERE id = ?`,
      [status, reviewNotes, reviewerId, submissionId]
    );

    res.json({
      success: true,
      message: 'KYC submission status updated successfully'
    });

  } catch (error) {
    console.error('❌ Update KYC status error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to update KYC submission status'
    });
  }
};

// Get user's own KYC submissions
const getUserKYCSubmissions = async (req, res) => {
  try {
    const userId = req.user.id;

    // Use the correct column name: submitted_at
    const [submissions] = await pool.execute(
      'SELECT * FROM kyc_submissions WHERE user_id = ? ORDER BY submitted_at DESC',
      [userId]
    );

    res.status(200).json({
      success: true,
      data: submissions
    });
  } catch (error) {
    console.error('Error getting user KYC submissions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve KYC submissions'
    });
  }
};

// Get user's specific KYC submission
const getUserKYCSubmissionById = async (req, res) => {
  try {
    const { submissionId } = req.params;
    const userId = req.user.id;

    const [submissions] = await pool.execute(
      'SELECT * FROM kyc_submissions WHERE id = ? AND user_id = ?',
      [submissionId, userId]
    );

    if (submissions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'KYC submission not found'
      });
    }

    res.status(200).json({
      success: true,
      data: submissions[0]
    });
  } catch (error) {
    console.error('Error getting user KYC submission:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve KYC submission'
    });
  }
};

module.exports = {
  submitKYC,
  getUserKYCSubmissions,
  getUserKYCSubmissionById,
  getKYCSubmissions,
  getKYCSubmissionById,
  updateKYCStatus
};

const { pool, dbConfig } = require("../config/database");

class KycSubmissionModel {
  // Create kyc_submissions table
  static async createTable() {
    const connection = await pool.getConnection();
    try {
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS kyc_submissions (
          id VARCHAR(36) PRIMARY KEY,
          user_id VARCHAR(36) NULL,
          dba_name VARCHAR(100),
          business_type VARCHAR(50),
          customer_legal_name VARCHAR(100),
          state_country VARCHAR(100),
          year_of_incorporation INT,
          federal_tax_number VARCHAR(20),
          physical_address TEXT,
          billing_address TEXT,
          parent_company_address TEXT,
          website VARCHAR(255),
          social_media VARCHAR(255),
          owners_info TEXT,
          compliance_contact_name VARCHAR(100),
          compliance_contact_email VARCHAR(100),
          compliance_contact_phone VARCHAR(20),
          operations_contact_name VARCHAR(100),
          operations_contact_email VARCHAR(100),
          operations_contact_phone VARCHAR(20),
          services_provided VARCHAR(100),
          business_served VARCHAR(100),
          telemarketing BOOLEAN,
          auto_dialed BOOLEAN,
          additional_details TEXT,
          status ENUM('pending', 'approved', 'rejected', 'under_review') DEFAULT 'pending',
          submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          reviewed_at TIMESTAMP NULL,
          reviewed_by VARCHAR(36),
          review_notes TEXT,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          INDEX idx_user_id (user_id),
          INDEX idx_status (status),
          INDEX idx_submitted_at (submitted_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      // Check and update user_id to allow NULL if needed
      await this.updateUserIdToAllowNull(connection);

      console.log("✅ KYC submissions table created/updated successfully");
    } finally {
      connection.release();
    }
  }

  // Update user_id column to allow NULL
  static async updateUserIdToAllowNull(connection) {
    const [userIdColumn] = await connection.execute(
      `
      SELECT IS_NULLABLE 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'kyc_submissions' AND COLUMN_NAME = 'user_id'
    `,
      [dbConfig.database]
    );

    if (userIdColumn.length > 0 && userIdColumn[0].IS_NULLABLE === "NO") {
      console.log("🔄 Updating kyc_submissions table to allow NULL user_id...");
      await connection.execute(`
        ALTER TABLE kyc_submissions 
        MODIFY COLUMN user_id VARCHAR(36) NULL
      `);
      console.log("✅ Updated kyc_submissions table to allow NULL user_id");
    }
  }

  // Create KYC submission
  static async create(kycData) {
    const connection = await pool.getConnection();
    try {
      const { v4: uuidv4 } = require("uuid");
      const submissionId = uuidv4();

      const [result] = await connection.execute(
        `
        INSERT INTO kyc_submissions (
          id, user_id, dba_name, business_type, customer_legal_name, state_country,
          year_of_incorporation, federal_tax_number, physical_address, billing_address,
          parent_company_address, website, social_media, owners_info,
          compliance_contact_name, compliance_contact_email, compliance_contact_phone,
          operations_contact_name, operations_contact_email, operations_contact_phone,
          services_provided, business_served, telemarketing, auto_dialed, additional_details
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
        [
          submissionId,
          kycData.user_id || null,
          kycData.dba_name,
          kycData.business_type,
          kycData.customer_legal_name,
          kycData.state_country,
          kycData.year_of_incorporation,
          kycData.federal_tax_number,
          kycData.physical_address,
          kycData.billing_address,
          kycData.parent_company_address,
          kycData.website,
          kycData.social_media,
          kycData.owners_info,
          kycData.compliance_contact_name,
          kycData.compliance_contact_email,
          kycData.compliance_contact_phone,
          kycData.operations_contact_name,
          kycData.operations_contact_email,
          kycData.operations_contact_phone,
          kycData.services_provided,
          kycData.business_served,
          kycData.telemarketing,
          kycData.auto_dialed,
          kycData.additional_details,
        ]
      );

      return { id: submissionId, ...kycData };
    } finally {
      connection.release();
    }
  }

  // Find KYC submission by ID
  static async findById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM kyc_submissions WHERE id = ?",
        [id]
      );
      return rows[0] || null;
    } finally {
      connection.release();
    }
  }

  // Find KYC submissions by user ID
  static async findByUserId(userId) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM kyc_submissions WHERE user_id = ? ORDER BY submitted_at DESC",
        [userId]
      );
      return rows;
    } finally {
      connection.release();
    }
  }

  // Get all KYC submissions with pagination
  static async getAll(limit = 10, offset = 0, status = null) {
    const connection = await pool.getConnection();
    try {
      let query = "SELECT * FROM kyc_submissions";
      let params = [];

      if (status) {
        query += " WHERE status = ?";
        params.push(status);
      }

      query += " ORDER BY submitted_at DESC LIMIT ? OFFSET ?";
      params.push(limit, offset);

      const [rows] = await connection.execute(query, params);
      return rows;
    } finally {
      connection.release();
    }
  }

  // Update KYC submission status
  static async updateStatus(id, status, reviewedBy = null, reviewNotes = null) {
    const connection = await pool.getConnection();
    try {
      await connection.execute(
        `
        UPDATE kyc_submissions 
        SET status = ?, reviewed_at = CURRENT_TIMESTAMP, reviewed_by = ?, review_notes = ?
        WHERE id = ?
      `,
        [status, reviewedBy, reviewNotes, id]
      );

      return await this.findById(id);
    } finally {
      connection.release();
    }
  }
}

module.exports = KycSubmissionModel;

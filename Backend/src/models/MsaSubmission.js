const { pool, dbConfig } = require("../config/database");

class MsaSubmissionModel {
  // Create msa_submissions table
  static async createTable() {
    const connection = await pool.getConnection();
    try {
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS msa_submissions (
          id VARCHAR(36) PRIMARY KEY,
          user_id VARCHAR(36) NULL,
          customer_name VARCHAR(255) NOT NULL,
          registered_at VARCHAR(255) NOT NULL,
          company_type VARCHAR(100) NOT NULL,
          address_1 VARCHAR(255) NOT NULL,
          address_2 VARCHAR(255),
          city VARCHAR(100) NOT NULL,
          state VARCHAR(100) NOT NULL,
          zip VARCHAR(20) NOT NULL,
          country VARCHAR(100) NOT NULL,
          phone_number VARCHAR(20) NOT NULL,
          email VARCHAR(255) NOT NULL,
          witness_customer_name VARCHAR(255) NOT NULL,
          witness_signed VARCHAR(255),
          witness_by VARCHAR(255) NOT NULL,
          witness_title VARCHAR(255) NOT NULL,
          witness_date DATE NOT NULL,
          signature TEXT NOT NULL,
          agree_to_terms BOOLEAN NOT NULL DEFAULT false,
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

      // Check and update signature column to TEXT if needed
      await this.updateSignatureColumnToText(connection);

      console.log("✅ MSA submissions table created/updated successfully");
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
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'msa_submissions' AND COLUMN_NAME = 'user_id'
    `,
      [dbConfig.database]
    );

    if (userIdColumn.length > 0 && userIdColumn[0].IS_NULLABLE === "NO") {
      console.log("🔄 Updating msa_submissions table to allow NULL user_id...");
      await connection.execute(`
        ALTER TABLE msa_submissions 
        MODIFY COLUMN user_id VARCHAR(36) NULL
      `);
      console.log("✅ Updated msa_submissions table to allow NULL user_id");
    }
  }

  // Update signature column to TEXT type
  static async updateSignatureColumnToText(connection) {
    const [signatureColumn] = await connection.execute(
      `
      SELECT DATA_TYPE, CHARACTER_MAXIMUM_LENGTH 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'msa_submissions' AND COLUMN_NAME = 'signature'
    `,
      [dbConfig.database]
    );

    if (signatureColumn.length > 0 && signatureColumn[0].DATA_TYPE === 'varchar') {
      console.log("🔄 Updating msa_submissions table to change signature column to TEXT...");
      await connection.execute(`
        ALTER TABLE msa_submissions 
        MODIFY COLUMN signature TEXT NOT NULL
      `);
      console.log("✅ Updated msa_submissions table signature column to TEXT");
    }
  }

  // Create MSA submission
  static async create(msaData) {
    const connection = await pool.getConnection();
    try {
      const { v4: uuidv4 } = require("uuid");
      const submissionId = uuidv4();

      const [result] = await connection.execute(
        `
        INSERT INTO msa_submissions (
          id, user_id, customer_name, registered_at, company_type,
          address_1, address_2, city, state, zip, country,
          phone_number, email, witness_customer_name, witness_signed,
          witness_by, witness_title, witness_date, signature, agree_to_terms
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
        [
          submissionId,
          msaData.user_id || null,
          msaData.customer_name,
          msaData.registered_at,
          msaData.company_type,
          msaData.address_1,
          msaData.address_2 || null,
          msaData.city,
          msaData.state,
          msaData.zip,
          msaData.country,
          msaData.phone_number,
          msaData.email,
          msaData.witness_customer_name,
          msaData.witness_signed || null,
          msaData.witness_by,
          msaData.witness_title,
          msaData.witness_date,
          msaData.signature,
          msaData.agreeToTerms || false,
        ]
      );

      return { id: submissionId, ...msaData };
    } finally {
      connection.release();
    }
  }

  // Find MSA submission by ID
  static async findById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM msa_submissions WHERE id = ?",
        [id]
      );
      return rows[0] || null;
    } finally {
      connection.release();
    }
  }

  // Find MSA submissions by user ID
  static async findByUserId(userId) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM msa_submissions WHERE user_id = ? ORDER BY submitted_at DESC",
        [userId]
      );
      return rows;
    } finally {
      connection.release();
    }
  }

  // Get all MSA submissions with pagination
  static async getAll(limit = 10, offset = 0, status = null) {
    const connection = await pool.getConnection();
    try {
      let query = "SELECT * FROM msa_submissions";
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

  // Update MSA submission status
  static async updateStatus(id, status, reviewedBy = null, reviewNotes = null) {
    const connection = await pool.getConnection();
    try {
      await connection.execute(
        `
        UPDATE msa_submissions 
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

module.exports = MsaSubmissionModel;

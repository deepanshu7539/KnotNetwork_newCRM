const { pool, dbConfig } = require("../config/database");

class ContactModel {
  // Create contact_submissions table
  static async createTable() {
    const connection = await pool.getConnection();
    try {
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS contact_submissions (
          id VARCHAR(36) PRIMARY KEY,
          user_id VARCHAR(36) NULL,
          user_name VARCHAR(100) NOT NULL,
          user_email VARCHAR(100) NOT NULL,
          user_phone VARCHAR(20) NOT NULL,
          subject VARCHAR(200) NOT NULL,
          message TEXT NOT NULL,
          status ENUM('new', 'in_progress', 'resolved', 'closed') DEFAULT 'new',
          submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          responded_at TIMESTAMP NULL,
          responded_by VARCHAR(36),
          response_notes TEXT,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          INDEX idx_user_id (user_id),
          INDEX idx_status (status),
          INDEX idx_submitted_at (submitted_at),
          INDEX idx_user_email (user_email)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);


    } finally {
      connection.release();
    }
  }

  // Create contact submission
  static async create(contactData) {
    const connection = await pool.getConnection();
    try {
      const { v4: uuidv4 } = require("uuid");
      const submissionId = uuidv4();

      const [result] = await connection.execute(
        `
        INSERT INTO contact_submissions (
          id, user_id, user_name, user_email, user_phone, subject, message
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
        [
          submissionId,
          contactData.user_id || null,
          contactData.user_name,
          contactData.user_email,
          contactData.user_phone,
          contactData.subject,
          contactData.message,
        ]
      );

      return { id: submissionId, ...contactData };
    } finally {
      connection.release();
    }
  }

  // Find contact submission by ID
  static async findById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM contact_submissions WHERE id = ?",
        [id]
      );
      return rows[0] || null;
    } finally {
      connection.release();
    }
  }

  // Find contact submissions by user ID
  static async findByUserId(userId) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM contact_submissions WHERE user_id = ? ORDER BY submitted_at DESC",
        [userId]
      );
      return rows;
    } finally {
      connection.release();
    }
  }

  // Find contact submissions by email
  static async findByEmail(email) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM contact_submissions WHERE user_email = ? ORDER BY submitted_at DESC",
        [email]
      );
      return rows;
    } finally {
      connection.release();
    }
  }

  // Get all contact submissions with pagination
  static async getAll(limit = 10, offset = 0, status = null) {
    const connection = await pool.getConnection();
    try {
      let query = "SELECT * FROM contact_submissions";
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

  // Get total count of contact submissions
  static async getCount(status = null) {
    const connection = await pool.getConnection();
    try {
      let query = "SELECT COUNT(*) as count FROM contact_submissions";
      let params = [];

      if (status) {
        query += " WHERE status = ?";
        params.push(status);
      }

      const [rows] = await connection.execute(query, params);
      return rows[0].count;
    } finally {
      connection.release();
    }
  }

  // Update contact submission status
  static async updateStatus(id, status, respondedBy = null, responseNotes = null) {
    const connection = await pool.getConnection();
    try {
      await connection.execute(
        `
        UPDATE contact_submissions 
        SET status = ?, responded_at = CURRENT_TIMESTAMP, responded_by = ?, response_notes = ?
        WHERE id = ?
      `,
        [status, respondedBy, responseNotes, id]
      );

      return await this.findById(id);
    } finally {
      connection.release();
    }
  }
}

module.exports = ContactModel;

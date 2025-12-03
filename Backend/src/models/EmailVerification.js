const { pool, dbConfig } = require('../config/database');

class EmailVerificationModel {
  // Create email_verifications table
  static async createTable() {
    const connection = await pool.getConnection();
    try {
      // Check if table exists and needs migration
      const [tables] = await connection.execute(`
        SELECT COLUMN_NAME, IS_NULLABLE 
        FROM INFORMATION_SCHEMA.COLUMNS 
        WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'email_verifications' AND COLUMN_NAME = 'user_id'
      `, [dbConfig.database]);
      
      if (tables.length > 0 && tables[0].IS_NULLABLE === 'NO') {
        console.log('🔄 Migrating email_verifications table to allow NULL user_id...');
        await connection.execute('DROP TABLE IF EXISTS email_verifications');
      }

      await connection.execute(`
        CREATE TABLE IF NOT EXISTS email_verifications (
          id VARCHAR(36) PRIMARY KEY,
          user_id VARCHAR(36) NULL,
          email VARCHAR(100) NOT NULL,
          otp VARCHAR(6) NOT NULL,
          otp_expires_at TIMESTAMP NOT NULL,
          is_used BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          INDEX idx_user_id (user_id),
          INDEX idx_email (email),
          INDEX idx_otp_expires (otp_expires_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);
      
      console.log('✅ Email verifications table created successfully');
    } finally {
      connection.release();
    }
  }

  // Create email verification
  static async create(verificationData) {
    const connection = await pool.getConnection();
    try {
      const { v4: uuidv4 } = require('uuid');
      const verificationId = uuidv4();
      
      const [result] = await connection.execute(`
        INSERT INTO email_verifications (id, user_id, email, otp, otp_expires_at) 
        VALUES (?, ?, ?, ?, ?)
      `, [
        verificationId,
        verificationData.user_id || null,
        verificationData.email,
        verificationData.otp,
        verificationData.otp_expires_at
      ]);
      
      return { id: verificationId, ...verificationData };
    } finally {
      connection.release();
    }
  }

  // Find verification by email and OTP
  static async findByEmailAndOtp(email, otp) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM email_verifications WHERE email = ? AND otp = ? AND is_used = FALSE AND otp_expires_at > NOW()',
        [email, otp]
      );
      return rows[0] || null;
    } finally {
      connection.release();
    }
  }

  // Mark verification as used
  static async markAsUsed(id) {
    const connection = await pool.getConnection();
    try {
      await connection.execute(
        'UPDATE email_verifications SET is_used = TRUE WHERE id = ?',
        [id]
      );
    } finally {
      connection.release();
    }
  }

  // Clean expired verifications
  static async cleanExpired() {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.execute(
        'DELETE FROM email_verifications WHERE otp_expires_at < NOW()'
      );
      return result.affectedRows;
    } finally {
      connection.release();
    }
  }
}

module.exports = EmailVerificationModel;

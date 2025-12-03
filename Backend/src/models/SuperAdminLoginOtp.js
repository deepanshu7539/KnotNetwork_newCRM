const { pool } = require('../config/database');

class SuperAdminLoginOtpModel {
  // Create super_admin_login_otps table
  static async createTable() {
    const connection = await pool.getConnection();
    try {
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS super_admin_login_otps (
          id VARCHAR(36) PRIMARY KEY,
          user_id VARCHAR(36) NOT NULL,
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
      
      console.log('✅ Super admin login OTPs table created successfully');
    } finally {
      connection.release();
    }
  }

  // Create super admin login OTP
  static async create(otpData) {
    const connection = await pool.getConnection();
    try {
      const { v4: uuidv4 } = require('uuid');
      const otpId = uuidv4();
      
      await connection.execute(`
        INSERT INTO super_admin_login_otps (id, user_id, email, otp, otp_expires_at) 
        VALUES (?, ?, ?, ?, ?)
      `, [
        otpId,
        otpData.user_id,
        otpData.email,
        otpData.otp,
        otpData.otp_expires_at
      ]);
      
      return { id: otpId, ...otpData };
    } finally {
      connection.release();
    }
  }

  // Find OTP by email and code
  static async findByEmailAndOtp(email, otp) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM super_admin_login_otps WHERE email = ? AND otp = ? AND is_used = FALSE AND otp_expires_at > NOW()',
        [email, otp]
      );
      return rows[0] || null;
    } finally {
      connection.release();
    }
  }

  // Mark OTP as used
  static async markAsUsed(id) {
    const connection = await pool.getConnection();
    try {
      await connection.execute(
        'UPDATE super_admin_login_otps SET is_used = TRUE WHERE id = ?',
        [id]
      );
    } finally {
      connection.release();
    }
  }
}

module.exports = SuperAdminLoginOtpModel;
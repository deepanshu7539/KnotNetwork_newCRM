const { pool } = require('../config/database');

class UserSessionModel {
  // Create user_sessions table
  static async createTable() {
    const connection = await pool.getConnection();
    try {
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS user_sessions (
          id VARCHAR(36) PRIMARY KEY,
          user_id VARCHAR(36) NOT NULL,
          session_token VARCHAR(1000) NOT NULL,
          ip_address VARCHAR(45),
          user_agent TEXT,
          expires_at TIMESTAMP NOT NULL,
          is_active BOOLEAN DEFAULT TRUE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          INDEX idx_user_id (user_id),
          INDEX idx_session_token (session_token(255)),
          INDEX idx_expires_at (expires_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);
      
      console.log('✅ User sessions table created successfully');
    } finally {
      connection.release();
    }
  }

  // Create session
  static async create(sessionData) {
    const connection = await pool.getConnection();
    try {
      const { v4: uuidv4 } = require('uuid');
      const sessionId = uuidv4();
      
      await connection.execute(`
        INSERT INTO user_sessions (id, user_id, session_token, ip_address, user_agent, expires_at) 
        VALUES (?, ?, ?, ?, ?, ?)
      `, [
        sessionId,
        sessionData.user_id,
        sessionData.session_token,
        sessionData.ip_address,
        sessionData.user_agent,
        sessionData.expires_at
      ]);
      
      return { id: sessionId, ...sessionData };
    } finally {
      connection.release();
    }
  }

  // Find active session
  static async findActiveSession(sessionToken) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM user_sessions WHERE session_token = ? AND is_active = TRUE AND expires_at > NOW()',
        [sessionToken]
      );
      return rows[0] || null;
    } finally {
      connection.release();
    }
  }

  // Deactivate session
  static async deactivateSession(sessionToken) {
    const connection = await pool.getConnection();
    try {
      await connection.execute(
        'UPDATE user_sessions SET is_active = FALSE WHERE session_token = ?',
        [sessionToken]
      );
    } finally {
      connection.release();
    }
  }
}

module.exports = UserSessionModel;
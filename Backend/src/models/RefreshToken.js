const { pool, dbConfig } = require('../config/database');

class RefreshTokenModel {
  // Create refresh_tokens table
  static async createTable() {
    const connection = await pool.getConnection();
    try {
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS refresh_tokens (
          id VARCHAR(36) PRIMARY KEY,
          user_id VARCHAR(36) NOT NULL,
          token VARCHAR(1000) NOT NULL,
          expires_at TIMESTAMP NOT NULL,
          user_type ENUM('user', 'super_admin') DEFAULT 'user',
          is_revoked BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          INDEX idx_user_id (user_id),
          INDEX idx_token (token(255)),
          INDEX idx_expires_at (expires_at),
          INDEX idx_user_type (user_type)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      // Check and add user_type column if it doesn't exist
      await this.addUserTypeColumnIfNotExists(connection);
      
      console.log('✅ Refresh tokens table created/updated successfully');
    } finally {
      connection.release();
    }
  }

  // Add user_type column if it doesn't exist
  static async addUserTypeColumnIfNotExists(connection) {
    const [userTypeColumn] = await connection.execute(`
      SELECT COLUMN_NAME 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'refresh_tokens' AND COLUMN_NAME = 'user_type'
    `, [dbConfig.database]);

    if (userTypeColumn.length === 0) {
      console.log('🔄 Adding user_type column to refresh_tokens table...');
      await connection.execute(`
        ALTER TABLE refresh_tokens 
        ADD COLUMN user_type ENUM('user', 'super_admin') DEFAULT 'user' AFTER expires_at
      `);
      await connection.execute(`
        CREATE INDEX idx_user_type ON refresh_tokens(user_type)
      `);
    }
  }

  // Create refresh token
  static async create(tokenData) {
    const connection = await pool.getConnection();
    try {
      const { v4: uuidv4 } = require('uuid');
      const tokenId = uuidv4();
      
      await connection.execute(`
        INSERT INTO refresh_tokens (id, user_id, token, expires_at, user_type) 
        VALUES (?, ?, ?, ?, ?)
      `, [
        tokenId,
        tokenData.user_id,
        tokenData.token,
        tokenData.expires_at,
        tokenData.user_type || 'user'
      ]);
      
      return { id: tokenId, ...tokenData };
    } finally {
      connection.release();
    }
  }

  // Find valid token
  static async findValidToken(token) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM refresh_tokens WHERE token = ? AND is_revoked = FALSE AND expires_at > NOW()',
        [token]
      );
      return rows[0] || null;
    } finally {
      connection.release();
    }
  }

  // Revoke token
  static async revokeToken(token) {
    const connection = await pool.getConnection();
    try {
      await connection.execute(
        'UPDATE refresh_tokens SET is_revoked = TRUE WHERE token = ?',
        [token]
      );
    } finally {
      connection.release();
    }
  }

  // Revoke all user tokens
  static async revokeAllUserTokens(userId) {
    const connection = await pool.getConnection();
    try {
      await connection.execute(
        'UPDATE refresh_tokens SET is_revoked = TRUE WHERE user_id = ?',
        [userId]
      );
    } finally {
      connection.release();
    }
  }
}

module.exports = RefreshTokenModel;
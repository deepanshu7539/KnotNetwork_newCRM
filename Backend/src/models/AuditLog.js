const { pool } = require('../config/database');

class AuditLogModel {
  // Create audit_logs table
  static async createTable() {
    const connection = await pool.getConnection();
    try {
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS audit_logs (
          id VARCHAR(36) PRIMARY KEY,
          user_id VARCHAR(36),
          action VARCHAR(100) NOT NULL,
          resource_type VARCHAR(50),
          resource_id VARCHAR(36),
          details JSON,
          ip_address VARCHAR(45),
          user_agent TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
          INDEX idx_user_id (user_id),
          INDEX idx_action (action),
          INDEX idx_created_at (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);
      
      console.log('✅ Audit logs table created successfully');
    } finally {
      connection.release();
    }
  }

  // Create audit log entry
  static async create(logData) {
    const connection = await pool.getConnection();
    try {
      const { v4: uuidv4 } = require('uuid');
      const logId = uuidv4();
      
      await connection.execute(`
        INSERT INTO audit_logs (id, user_id, action, resource_type, resource_id, details, ip_address, user_agent) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        logId,
        logData.user_id || null,
        logData.action,
        logData.resource_type || null,
        logData.resource_id || null,
        JSON.stringify(logData.details) || null,
        logData.ip_address || null,
        logData.user_agent || null
      ]);
      
      return { id: logId, ...logData };
    } finally {
      connection.release();
    }
  }

  // Get audit logs with pagination
  static async getAll(limit = 50, offset = 0, userId = null) {
    const connection = await pool.getConnection();
    try {
      let query = 'SELECT * FROM audit_logs';
      let params = [];
      
      if (userId) {
        query += ' WHERE user_id = ?';
        params.push(userId);
      }
      
      query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
      params.push(limit, offset);
      
      const [rows] = await connection.execute(query, params);
      return rows;
    } finally {
      connection.release();
    }
  }
}

module.exports = AuditLogModel;
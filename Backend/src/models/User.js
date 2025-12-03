const { pool, dbConfig } = require("../config/database");

class UserModel {
  // Create users table
  static async createTable() {
    const connection = await pool.getConnection();
    try {
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS users (
          id VARCHAR(36) PRIMARY KEY,
          first_name VARCHAR(50) NOT NULL,
          last_name VARCHAR(50) NOT NULL,
          email VARCHAR(100) UNIQUE NOT NULL,
          phone VARCHAR(20),
          address TEXT,
          password_hash VARCHAR(255) NOT NULL,
          email_verified BOOLEAN DEFAULT FALSE,
          phone_verified BOOLEAN DEFAULT FALSE,
          is_active BOOLEAN DEFAULT TRUE,
          is_super_admin BOOLEAN DEFAULT FALSE,
          role ENUM('user', 'admin', 'moderator') DEFAULT 'user',
          last_login TIMESTAMP NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          INDEX idx_email (email),
          INDEX idx_phone (phone),
          INDEX idx_role (role),
          INDEX idx_is_super_admin (is_super_admin),
          INDEX idx_created_at (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      // Check and add is_super_admin column if it doesn't exist
      await this.addSuperAdminColumnIfNotExists(connection);

      console.log("✅ Users table created/updated successfully");
    } finally {
      connection.release();
    }
  }

  // Add is_super_admin column if it doesn't exist
  static async addSuperAdminColumnIfNotExists(connection) {
    const [superAdminColumn] = await connection.execute(
      `
      SELECT COLUMN_NAME 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'users' AND COLUMN_NAME = 'is_super_admin'
    `,
      [dbConfig.database]
    );

    if (superAdminColumn.length === 0) {
      console.log("🔄 Adding is_super_admin column to users table...");
      await connection.execute(`
        ALTER TABLE users 
        ADD COLUMN is_super_admin BOOLEAN DEFAULT FALSE AFTER is_active
      `);
      await connection.execute(`
        CREATE INDEX idx_is_super_admin ON users(is_super_admin)
      `);
    }
  }

  // Create default super admin user
  static async createDefaultSuperAdmin() {
    const connection = await pool.getConnection();
    try {
      const [superAdmins] = await connection.execute(
        "SELECT COUNT(*) as count FROM users WHERE is_super_admin = TRUE"
      );

      if (superAdmins[0].count === 0) {
        console.log("🔄 Creating default super admin user...");

        const bcrypt = require("bcryptjs");
        const { v4: uuidv4 } = require("uuid");
        const defaultPassword = "admin123"; // Change this in production
        const passwordHash = await bcrypt.hash(defaultPassword, 12);

        await connection.execute(
          `
          INSERT INTO users (id, first_name, last_name, email, password_hash, email_verified, is_super_admin) 
          VALUES (?, ?, ?, ?, ?, TRUE, TRUE)
        `,
          [uuidv4(), "Super", "Admin", "admin@knotnetworks.com", passwordHash]
        );

        console.log(
          "✅ Default super admin created: admin@knotnetworks.com / admin123"
        );
        console.log("⚠️  Please change the default password in production!");
      }
    } finally {
      connection.release();
    }
  }

  // Create user
  static async create(userData) {
    const connection = await pool.getConnection();
    try {
      const { v4: uuidv4 } = require("uuid");
      const userId = uuidv4();

      const [result] = await connection.execute(
        `
        INSERT INTO users (id, first_name, last_name, email, phone, address, password_hash, role) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
        [
          userId,
          userData.first_name,
          userData.last_name,
          userData.email,
          userData.phone || null,
          userData.address || null,
          userData.password_hash,
          userData.role || "user",
        ]
      );

      return { id: userId, ...userData };
    } finally {
      connection.release();
    }
  }

  // Find user by email
  static async findByEmail(email) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
      );
      return rows[0] || null;
    } finally {
      connection.release();
    }
  }

  // Find user by ID
  static async findById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM users WHERE id = ?",
        [id]
      );
      return rows[0] || null;
    } finally {
      connection.release();
    }
  }

  // Update user
  static async update(id, updateData) {
    const connection = await pool.getConnection();
    try {
      const fields = [];
      const values = [];

      Object.keys(updateData).forEach((key) => {
        if (updateData[key] !== undefined) {
          fields.push(`${key} = ?`);
          values.push(updateData[key]);
        }
      });

      if (fields.length === 0) return null;

      values.push(id);

      await connection.execute(
        `UPDATE users SET ${fields.join(", ")} WHERE id = ?`,
        values
      );

      return await this.findById(id);
    } finally {
      connection.release();
    }
  }

  // Get all users with pagination
  static async getAll(limit = 10, offset = 0) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT id, first_name, last_name, email, phone, role, email_verified, is_active, created_at FROM users ORDER BY created_at DESC LIMIT ? OFFSET ?",
        [limit, offset]
      );
      return rows;
    } finally {
      connection.release();
    }
  }
}

module.exports = UserModel;

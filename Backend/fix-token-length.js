const mysql = require('mysql2/promise');
require('dotenv').config();

const fixTokenLength = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'knot_crm'
  });

  try {
    console.log('🔧 Fixing token column length in refresh_tokens table...');
    
    // Check current column definition
    const [columns] = await connection.execute(`
      SELECT COLUMN_NAME, DATA_TYPE, CHARACTER_MAXIMUM_LENGTH 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'refresh_tokens' AND COLUMN_NAME = 'token'
    `, [process.env.DB_NAME || 'knot_crm']);
    
    if (columns.length > 0) {
      const currentLength = columns[0].CHARACTER_MAXIMUM_LENGTH;
      console.log(`Current token column length: ${currentLength}`);
      
      if (currentLength < 1000) {
        // Drop the existing index first
        try {
          await connection.execute(`DROP INDEX idx_token ON refresh_tokens`);
          console.log('✅ Dropped existing token index');
        } catch (error) {
          console.log('ℹ️ No existing token index to drop');
        }
        
        // Update the token column to VARCHAR(1000) to handle longer JWT tokens
        await connection.execute(`
          ALTER TABLE refresh_tokens 
          MODIFY COLUMN token VARCHAR(1000) NOT NULL
        `);
        console.log('✅ Updated token column to VARCHAR(1000)');
        
        // Recreate the index with proper key length
        await connection.execute(`
          CREATE INDEX idx_token ON refresh_tokens (token(255))
        `);
        console.log('✅ Recreated token index with key length 255');
      } else {
        console.log('✅ Token column is already large enough');
      }
    } else {
      console.log('❌ Token column not found');
    }
    
    // Also check and fix session_token column
    const [sessionColumns] = await connection.execute(`
      SELECT COLUMN_NAME, DATA_TYPE, CHARACTER_MAXIMUM_LENGTH 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'user_sessions' AND COLUMN_NAME = 'session_token'
    `, [process.env.DB_NAME || 'knot_crm']);
    
    if (sessionColumns.length > 0) {
      const currentLength = sessionColumns[0].CHARACTER_MAXIMUM_LENGTH;
      console.log(`Current session_token column length: ${currentLength}`);
      
      if (currentLength < 1000) {
        // Drop the existing index first
        try {
          await connection.execute(`DROP INDEX idx_session_token ON user_sessions`);
          console.log('✅ Dropped existing session_token index');
        } catch (error) {
          console.log('ℹ️ No existing session_token index to drop');
        }
        
        await connection.execute(`
          ALTER TABLE user_sessions 
          MODIFY COLUMN session_token VARCHAR(1000) NOT NULL
        `);
        console.log('✅ Updated session_token column to VARCHAR(1000)');
        
        // Recreate the index with proper key length
        await connection.execute(`
          CREATE INDEX idx_session_token ON user_sessions (session_token(255))
        `);
        console.log('✅ Recreated session_token index with key length 255');
      } else {
        console.log('✅ Session_token column is already large enough');
      }
    }
    
    console.log('✅ Database migration completed successfully!');
    console.log('🔄 You can now test login again.');
    
  } catch (error) {
    console.error('❌ Migration error:', error.message);
  } finally {
    await connection.end();
  }
};

fixTokenLength();

const UserModel = require('./User');
const KycSubmissionModel = require('./KycSubmission');
const MsaSubmissionModel = require('./MsaSubmission');
const ContactModel = require('./Contact');
const EmailVerificationModel = require('./EmailVerification');
const LoginOtpModel = require('./LoginOtp');
const SuperAdminLoginOtpModel = require('./SuperAdminLoginOtp');
const RefreshTokenModel = require('./RefreshToken');
const UserSessionModel = require('./UserSession');
const AuditLogModel = require('./AuditLog');

// Initialize all database tables
const initializeAllTables = async () => {
  try {
    console.log('🔄 Initializing database tables...');
    
    // Create tables in correct order (considering foreign key dependencies)
    await UserModel.createTable();
    await EmailVerificationModel.createTable();
    await LoginOtpModel.createTable();
    await SuperAdminLoginOtpModel.createTable();
    await RefreshTokenModel.createTable();
    await UserSessionModel.createTable();
    await AuditLogModel.createTable();
    await KycSubmissionModel.createTable();
    await MsaSubmissionModel.createTable();
    await ContactModel.createTable();
    
    // Create default super admin
    await UserModel.createDefaultSuperAdmin();
    
    console.log('✅ All database tables initialized successfully');
  } catch (error) {
    console.error('❌ Database tables initialization failed:', error.message);
    throw error;
  }
};

module.exports = {
  UserModel,
  KycSubmissionModel,
  MsaSubmissionModel,
  ContactModel,
  EmailVerificationModel,
  LoginOtpModel,
  SuperAdminLoginOtpModel,
  RefreshTokenModel,
  UserSessionModel,
  AuditLogModel,
  initializeAllTables
};


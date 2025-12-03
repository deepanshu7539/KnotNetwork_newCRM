const { body, param, query, validationResult } = require('express-validator');

// Handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(error => ({
        field: error.path,
        message: error.msg,
        value: error.value
      }))
    });
  }
  next();
};

// Registration validation
const validateRegistration = [
  body('firstName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('First name can only contain letters and spaces'),
  
  body('lastName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Last name must be between 2 and 50 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Last name can only contain letters and spaces'),
  
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('phone')
    .optional()
    .trim()
    .matches(/^[\+]?[1-9][\d\s\(\)\-]{0,20}$/)
    .withMessage('Please provide a valid phone number'),
  
  body('address')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Address must not exceed 500 characters'),
  
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
  
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Password confirmation does not match password');
      }
      return true;
    }),
  
  body('terms')
    .isBoolean()
    .custom((value) => {
      if (!value) {
        throw new Error('You must accept the terms and conditions');
      }
      return true;
    }),
  
  handleValidationErrors
];

// Login validation
const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  
  handleValidationErrors
];

// Email verification validation
const validateEmailVerification = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  handleValidationErrors
];

// OTP verification validation
const validateOTPVerification = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('otp')
    .isLength({ min: 6, max: 6 })
    .withMessage('OTP must be exactly 6 digits')
    .isNumeric()
    .withMessage('OTP must contain only numbers'),
  
  handleValidationErrors
];

// Password reset request validation
const validatePasswordResetRequest = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  handleValidationErrors
];

// Password reset validation
const validatePasswordReset = [
  body('token')
    .notEmpty()
    .withMessage('Reset token is required'),
  
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
  
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Password confirmation does not match password');
      }
      return true;
    }),
  
  handleValidationErrors
];

// Profile update validation
const validateProfileUpdate = [
  body('firstName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('First name can only contain letters and spaces'),
  
  body('lastName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Last name must be between 2 and 50 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Last name can only contain letters and spaces'),
  
  body('phone')
    .optional()
    .trim()
    .matches(/^[\+]?[1-9][\d]{0,15}$/)
    .withMessage('Please provide a valid phone number'),
  
  body('address')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Address must not exceed 500 characters'),
  
  handleValidationErrors
];

// KYC submission validation
const validateKYCSubmission = [
  body('dba_name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('DBA name must be between 2 and 100 characters'),
  
  body('business_type')
    .trim()
    .isIn(['Wholesale', 'Wireless Telecom', 'Retail and Enterprise'])
    .withMessage('Please select a valid business type'),
  
  body('customer_legal_name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Customer legal name must be between 2 and 100 characters'),
  
  body('state_country')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('State/Country must be between 2 and 100 characters'),
  
  body('year_of_incorporation')
    .isInt({ min: 1800, max: new Date().getFullYear() })
    .withMessage('Please provide a valid year of incorporation'),
  
  body('federal_tax_number')
    .optional() // Make it optional
    .trim()
    .custom((value) => {
      if (value && value !== '' && value !== null) {
        // Only validate format if value is provided
        if (!/^\d{2}-\d{7}$/.test(value)) {
          throw new Error('Federal tax number must be in format XX-XXXXXXX');
        }
      }
      return true;
    }),
  
  body('physical_address')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Physical address must be between 10 and 500 characters'),
  
  body('billing_address')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Billing address must be between 10 and 500 characters'),
  
  body('parent_company_address')
    .optional() // Make this optional too
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Parent company address must be between 10 and 500 characters'),
  
  body('website')
    .optional()
    .trim()
    .isURL()
    .withMessage('Please provide a valid website URL'),
  
  body('social_media')
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage('Social media must not exceed 255 characters'),
  
  body('owners_info')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Owners information must be between 10 and 1000 characters'),
  
  body('compliance_contact_name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Compliance contact name must be between 2 and 100 characters'),
  
  body('compliance_contact_email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid compliance contact email'),
  
  body('compliance_contact_phone')
    .trim()
    .matches(/^[\+]?[1-9][\d]{0,15}$/)
    .withMessage('Please provide a valid compliance contact phone number'),
  
  body('operations_contact_name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Operations contact name must be between 2 and 100 characters'),
  
  body('operations_contact_email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid operations contact email'),
  
  body('operations_contact_phone')
    .trim()
    .matches(/^[\+]?[1-9][\d]{0,15}$/)
    .withMessage('Please provide a valid operations contact phone number'),
  
  body('services_provided')
    .trim()
    .isIn(['Local Inbound', 'Toll Free Inbound', 'Long Distance'])
    .withMessage('Please select a valid service type'),
  
  body('business_served')
    .trim()
    .isIn(['Conference Calling', 'Call Centres', 'International', 'Enterprise', 'Small And Medium Enterprise', 'Wireless Carriers', 'Hosted PBX', 'Other'])
    .withMessage('Please select a valid business type served'),
  
  body('telemarketing')
    .isBoolean()
    .withMessage('Please specify whether you engage in telemarketing'),
  
  body('auto_dialed')
    .isBoolean()
    .withMessage('Please specify whether you generate auto-dialed traffic'),
  
  body('additional_details')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Additional details must not exceed 2000 characters'),
  
  handleValidationErrors
];

// Pagination validation
const validatePagination = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  
  handleValidationErrors
];

// ID parameter validation
const validateId = [
  param('id')
    .isUUID()
    .withMessage('Invalid ID format'),
  
  handleValidationErrors
];

// Super admin login validation (for initial login)
const validateSuperAdminLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  handleValidationErrors
];

// Super admin email validation (for OTP requests)
const validateSuperAdminEmail = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  handleValidationErrors
];

// Super admin OTP verification validation
const validateSuperAdminOTP = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('otp')
    .isLength({ min: 6, max: 6 })
    .withMessage('OTP must be exactly 6 digits')
    .isNumeric()
    .withMessage('OTP must contain only numbers'),
  handleValidationErrors
];

// User update validation (for super admin)
const validateUserUpdate = [
  body('firstName')
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('First name must be between 1 and 50 characters'),
  body('lastName')
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('Last name must be between 1 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('phone')
    .optional()
    .isMobilePhone()
    .withMessage('Please provide a valid phone number'),
  body('address')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Address must be less than 500 characters'),
  body('isSuperAdmin')
    .optional()
    .isBoolean()
    .withMessage('isSuperAdmin must be a boolean value'),
  handleValidationErrors
];

// Contact submission validation
const validateContactSubmission = [
  body('user_name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  
  body('user_email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('user_phone')
    .trim()
    .matches(/^[\+]?[1-9][\d]{0,15}$/)
    .withMessage('Please provide a valid phone number'),
  
  body('subject')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Subject must be between 5 and 200 characters'),
  
  body('message')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Message must be between 10 and 2000 characters'),
  
  handleValidationErrors
];

// MSA submission validation
const validateMSASubmission = [
  body('customer_name')
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage('Customer name must be between 2 and 255 characters'),
  
  body('registered_at')
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage('Registration location must be between 2 and 255 characters'),
  
  body('company_type')
    .trim()
    .isIn(['Corporation', 'LLC', 'Partnership', 'Sole Proprietorship', 'Other'])
    .withMessage('Please select a valid company type'),
  
  body('address_1')
    .trim()
    .isLength({ min: 5, max: 255 })
    .withMessage('Address line 1 must be between 5 and 255 characters'),
  
  body('address_2')
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage('Address line 2 must not exceed 255 characters'),
  
  body('city')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('City must be between 2 and 100 characters'),
  
  body('state')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('State must be between 2 and 100 characters'),
  
  body('zip')
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage('ZIP code must be between 3 and 20 characters'),
  
  body('country')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Country must be between 2 and 100 characters'),
  
  body('phone_number')
    .trim()
    .matches(/^[\+]?[1-9][\d\s\(\)\-]{0,20}$/)
    .withMessage('Please provide a valid phone number'),
  
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('witness_customer_name')
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage('Witness customer name must be between 2 and 255 characters'),
  
  body('witness_signed')
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage('Witness signed field must not exceed 255 characters'),
  
  body('witness_by')
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage('Witness by field must be between 2 and 255 characters'),
  
  body('witness_title')
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage('Witness title must be between 2 and 255 characters'),
  
  body('witness_date')
    .isISO8601()
    .withMessage('Please provide a valid witness date'),
  
  body('signature')
    .notEmpty()
    .withMessage('E-signature is required')
    .custom((value) => {
      // Accept both data URLs (data:image/png;base64,...) and regular base64
      if (typeof value !== 'string') {
        throw new Error('Signature must be a string');
      }
      
      // Check if it's a data URL
      if (value.startsWith('data:image/')) {
        const base64Part = value.split(',')[1];
        if (!base64Part) {
          throw new Error('Invalid signature format');
        }
        // Basic base64 validation
        const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
        if (!base64Regex.test(base64Part)) {
          throw new Error('Invalid signature format');
        }
        return true;
      }
      
      // Check if it's regular base64
      const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
      if (!base64Regex.test(value)) {
        throw new Error('Invalid signature format');
      }
      
      return true;
    }),
  
  body('agreeToTerms')
    .isBoolean()
    .custom((value) => {
      if (!value) {
        throw new Error('You must agree to the terms and conditions');
      }
      return true;
    }),
  
  handleValidationErrors
];

module.exports = {
  handleValidationErrors,
  validateRegistration,
  validateLogin,
  validateEmailVerification,
  validateOTPVerification,
  validatePasswordResetRequest,
  validatePasswordReset,
  validateProfileUpdate,
  validateKYCSubmission,
  validateMSASubmission,
  validatePagination,
  validateId,
  validateSuperAdminLogin,
  validateSuperAdminEmail,
  validateSuperAdminOTP,
  validateUserUpdate,
  validateContactSubmission
};

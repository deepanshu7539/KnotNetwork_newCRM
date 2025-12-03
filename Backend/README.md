# KnotNetworks Backend API

admin pass admin123
user Deepanshu@123

A production-ready Node.js backend API for the KnotNetworks CRM application with comprehensive authentication, KYC management, contact handling, and admin functionalities. Built with Express.js, MySQL, and JWT authentication.

## 🏗️ Architecture Overview

```markdown:Backend/README.md
Backend/
├── src/
│   ├── config/          # Database and app configuration
│   ├── controllers/     # Request handlers and business logic
│   ├── middlewares/     # Custom middleware functions
│   ├── models/          # Database models and schemas
│   ├── routes/          # API route definitions
│   ├── services/        # External service integrations
│   ├── utils/           # Utility functions and helpers
│   └── server.js        # Main application entry point
├── env.example          # Environment variables template
├── package.json         # Dependencies and scripts
└── README.md           # This documentation
```

## 🚀 Core Features

### 🔐 Authentication & Authorization
- **JWT-based Authentication**: Secure token-based authentication with access and refresh tokens
- **Multi-Factor Authentication**: OTP-based email verification for enhanced security
- **Role-Based Access Control**: User, Admin, and Super Admin roles with granular permissions
- **Session Management**: Secure session handling with automatic token refresh
- **Password Security**: bcrypt hashing with configurable rounds (default: 12)

### 📊 KYC Management System
- **Comprehensive KYC Forms**: Complete business verification with 20+ fields
- **Status Tracking**: Pending, Approved, Rejected, Under Review statuses
- **Admin Review System**: Super admin interface for KYC review and approval
- **Audit Trail**: Complete history of KYC submissions and status changes
- **Document Validation**: Input validation and business logic verification

### 📝 Contact Management
- **Public Contact Forms**: Anonymous and authenticated contact submissions
- **Admin Dashboard**: Contact management interface for super admins
- **Status Management**: New, In Progress, Resolved, Closed status tracking
- **Email Notifications**: Automated notifications for new submissions
- **Response Tracking**: Admin response notes and resolution tracking

### 🛡️ Security Features
- **Rate Limiting**: Global and endpoint-specific rate limiting
- **Input Validation**: Comprehensive request validation with express-validator
- **CORS Protection**: Configurable cross-origin resource sharing
- **Security Headers**: Helmet.js for security headers
- **SQL Injection Protection**: Parameterized queries with mysql2
- **Audit Logging**: Complete audit trail for all user actions

### 📨 Email Service Integration
- **SMTP Integration**: Nodemailer with configurable SMTP settings
- **Template System**: Structured email templates for different notifications
- **OTP Delivery**: Secure OTP generation and delivery
- **Error Handling**: Robust error handling for email delivery failures

## 📋 Prerequisites

### System Requirements
- **Node.js**: v16.0.0 or higher
- **MySQL**: v8.0.0 or higher
- **npm**: v8.0.0 or higher (or yarn v1.22.0+)

### Development Tools
- **Git**: For version control
- **Postman/Insomnia**: For API testing
- **MySQL Workbench**: For database management

## 🛠️ Installation & Setup

### 1. Repository Setup
```bash
# Clone the repository
git clone <repository-url>
cd Knot-CRM/Backend

# Install dependencies
npm install
```

### 2. Environment Configuration
```bash
# Copy environment template
cp env.example .env

# Edit .env with your configuration
nano .env
```

### 3. Database Setup
```sql
-- Create database
CREATE DATABASE knotnetworks_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user (optional)
CREATE USER 'knotnetworks_user'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON knotnetworks_db.* TO 'knotnetworks_user'@'localhost';
FLUSH PRIVILEGES;
```

### 4. Environment Variables Configuration

#### Required Variables
```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_secure_password
DB_NAME=knotnetworks_db

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your_refresh_token_secret_here
JWT_REFRESH_EXPIRES_IN=30d

# Email Configuration
EMAIL_HOST=smtp.hostinger.com
EMAIL_PORT=465
EMAIL_USER=info@didroute.com
EMAIL_PASS=your_email_password
EMAIL_FROM=KnotNetworks <noreply@knotnetworks.com>

# Security Configuration
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

#### Optional Variables
```env
# Logging Configuration
LOG_LEVEL=info
LOG_FILE_PATH=logs/app.log

# Redis Configuration (for session management - optional)
REDIS_URL=redis://localhost:6379

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=uploads/
```

### 5. JWT Secret Generation
```bash
# Generate JWT_SECRET
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Generate JWT_REFRESH_SECRET
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 6. Start Development Server
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## 📚 API Documentation

### Base URL
```
Development: http://localhost:5000
Production: https://api.knotnetworks.com
```

### Authentication Endpoints

#### User Registration
```http
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "address": "123 Main St, City, State",
  "password": "SecurePass123!",
  "confirmPassword": "SecurePass123!",
  "terms": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful. Please check your email for verification.",
  "data": {
    "userId": "uuid-here",
    "email": "john@example.com"
  }
}
```

#### Send Email OTP
```http
POST /api/auth/send-otp
Content-Type: application/json

{
  "email": "john@example.com"
}
```

#### Verify Email OTP
```http
POST /api/auth/verify-otp
Content-Type: application/json

{
  "email": "john@example.com",
  "otp": "123456"
}
```

#### User Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid-here",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "expiresIn": "7d"
    }
  }
}
```

#### Refresh Access Token
```http
POST /api/auth/refresh-token
Content-Type: application/json

{
  "refreshToken": "your_refresh_token_here"
}
```

#### User Logout
```http
POST /api/auth/logout
Authorization: Bearer your_access_token
Content-Type: application/json

{
  "refreshToken": "your_refresh_token_here"
}
```

### KYC Management Endpoints

#### Submit KYC Form
```http
POST /api/kyc/submit
Authorization: Bearer your_access_token
Content-Type: application/json

{
  "dba_name": "My Business",
  "business_type": "Wholesale",
  "customer_legal_name": "My Business LLC",
  "state_country": "California, USA",
  "year_of_incorporation": 2020,
  "federal_tax_number": "12-3456789",
  "physical_address": "123 Business St, City, State",
  "billing_address": "123 Business St, City, State",
  "parent_company_address": "123 Parent St, City, State",
  "website": "https://mybusiness.com",
  "social_media": "https://linkedin.com/mybusiness",
  "owners_info": "John Doe - 100% ownership",
  "compliance_contact_name": "John Doe",
  "compliance_contact_email": "compliance@mybusiness.com",
  "compliance_contact_phone": "+1234567890",
  "operations_contact_name": "Jane Smith",
  "operations_contact_email": "operations@mybusiness.com",
  "operations_contact_phone": "+1234567891",
  "services_provided": "Local Inbound",
  "business_served": "Enterprise",
  "telemarketing": false,
  "auto_dialed": false,
  "additional_details": "Additional information here"
}
```

#### Get User's KYC Status
```http
GET /api/kyc/status
Authorization: Bearer your_access_token
```

#### Get User's KYC Details
```http
GET /api/kyc/my-kyc
Authorization: Bearer your_access_token
```

### Contact Management Endpoints

#### Submit Contact Form (Public)
```http
POST /api/contact/submit
Content-Type: application/json

{
  "user_name": "John Doe",
  "user_email": "john@example.com",
  "user_phone": "+1234567890",
  "subject": "General Inquiry",
  "message": "I would like to know more about your services."
}
```

#### Submit Contact Form (Authenticated)
```http
POST /api/contact/submit
Authorization: Bearer your_access_token
Content-Type: application/json

{
  "subject": "General Inquiry",
  "message": "I would like to know more about your services."
}
```

### Super Admin Endpoints

#### Super Admin Login
```http
POST /api/super-admin/login
Content-Type: application/json

{
  "email": "admin@knotnetworks.com",
  "password": "admin_password"
}
```

#### Send Super Admin OTP
```http
POST /api/super-admin/send-otp
Content-Type: application/json

{
  "email": "admin@knotnetworks.com"
}
```

#### Verify Super Admin OTP
```http
POST /api/super-admin/verify-otp
Content-Type: application/json

{
  "email": "admin@knotnetworks.com",
  "otp": "123456"
}
```

#### Get All KYC Submissions (Admin)
```http
GET /api/kyc/submissions?page=1&limit=10&status=pending
Authorization: Bearer your_super_admin_token
```

#### Update KYC Status (Admin)
```http
PUT /api/kyc/submissions/:submissionId/status
Authorization: Bearer your_super_admin_token
Content-Type: application/json

{
  "status": "approved",
  "reviewNotes": "All documents verified successfully"
}
```

#### Get All Contact Submissions (Admin)
```http
GET /api/contact/submissions?page=1&limit=10&status=new
Authorization: Bearer your_super_admin_token
```

#### Update Contact Status (Admin)
```http
PUT /api/contact/submissions/:submissionId/status
Authorization: Bearer your_super_admin_token
Content-Type: application/json

{
  "status": "in_progress",
  "responseNotes": "Working on resolving this issue"
}
```

## 📄 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id CHAR(36) PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  password_hash VARCHAR(255) NOT NULL,
  email_verified BOOLEAN DEFAULT FALSE,
  phone_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  role ENUM('user', 'admin', 'super_admin') DEFAULT 'user',
  last_login TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role),
  INDEX idx_created_at (created_at)
);
```

### Email Verifications Table
```sql
CREATE TABLE email_verifications (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  email VARCHAR(255) NOT NULL,
  otp VARCHAR(6) NOT NULL,
  otp_expires_at TIMESTAMP NOT NULL,
  is_used BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_email (email),
  INDEX idx_otp_expires (otp_expires_at)
);
```

### Login OTPs Table
```sql
CREATE TABLE login_otps (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  email VARCHAR(255) NOT NULL,
  otp VARCHAR(6) NOT NULL,
  otp_expires_at TIMESTAMP NOT NULL,
  is_used BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_email (email),
  INDEX idx_otp_expires (otp_expires_at)
);
```

### Super Admin Login OTPs Table
```sql
CREATE TABLE super_admin_login_otps (
  id CHAR(36) PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  otp VARCHAR(6) NOT NULL,
  otp_expires_at TIMESTAMP NOT NULL,
  is_used BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_otp_expires (otp_expires_at)
);
```

### Refresh Tokens Table
```sql
CREATE TABLE refresh_tokens (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  token VARCHAR(500) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  is_revoked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_token (token),
  INDEX idx_expires_at (expires_at)
);
```

### User Sessions Table
```sql
CREATE TABLE user_sessions (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  session_token VARCHAR(500) NOT NULL,
  ip_address VARCHAR(45),
  user_agent TEXT,
  expires_at TIMESTAMP NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_session_token (session_token),
  INDEX idx_expires_at (expires_at)
);
```

### KYC Submissions Table
```sql
CREATE TABLE kyc_submissions (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  dba_name VARCHAR(255),
  business_type VARCHAR(100),
  customer_legal_name VARCHAR(255) NOT NULL,
  state_country VARCHAR(255),
  year_of_incorporation INT,
  federal_tax_number VARCHAR(50),
  physical_address TEXT,
  billing_address TEXT,
  parent_company_address TEXT,
  website VARCHAR(255),
  social_media VARCHAR(255),
  owners_info TEXT,
  compliance_contact_name VARCHAR(255),
  compliance_contact_email VARCHAR(255),
  compliance_contact_phone VARCHAR(20),
  operations_contact_name VARCHAR(255),
  operations_contact_email VARCHAR(255),
  operations_contact_phone VARCHAR(20),
  services_provided VARCHAR(255),
  business_served VARCHAR(100),
  telemarketing BOOLEAN DEFAULT FALSE,
  auto_dialed BOOLEAN DEFAULT FALSE,
  additional_details TEXT,
  status ENUM('pending', 'approved', 'rejected', 'under_review') DEFAULT 'pending',
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  reviewed_at TIMESTAMP NULL,
  reviewed_by CHAR(36) NULL,
  review_notes TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_user_id (user_id),
  INDEX idx_status (status),
  INDEX idx_submitted_at (submitted_at),
  INDEX idx_reviewed_by (reviewed_by)
);
```

### Contact Submissions Table
```sql
CREATE TABLE contact_submissions (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NULL,
  user_name VARCHAR(255) NOT NULL,
  user_email VARCHAR(255) NOT NULL,
  user_phone VARCHAR(20) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'in_progress', 'resolved', 'closed') DEFAULT 'new',
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  responded_at TIMESTAMP NULL,
  responded_by CHAR(36) NULL,
  response_notes TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (responded_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_user_id (user_id),
  INDEX idx_status (status),
  INDEX idx_submitted_at (submitted_at),
  INDEX idx_responded_by (responded_by)
);
```

### Audit Logs Table
```sql
CREATE TABLE audit_logs (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NULL,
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
  INDEX idx_resource_type (resource_type),
  INDEX idx_created_at (created_at)
);
```

## 🔧 Configuration Details

### Server Configuration
```javascript
// Security middleware configuration
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  crossOriginEmbedderPolicy: false
}));

// CORS configuration
app.use(cors({
  origin: true, // Allow all origins in development
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Rate limiting configuration
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});
```

### Database Configuration
```javascript
// Database connection pool configuration
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true
});
```

### JWT Configuration
```javascript
// JWT token configuration
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '2h';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '30d';

// Token generation with claims
const generateAccessToken = (userId, userType = 'user') => {
  return jwt.sign(
    { userId, userType },
    process.env.JWT_SECRET,
    { 
      expiresIn: JWT_EXPIRES_IN,
      issuer: 'knotnetworks',
      audience: 'knotnetworks-users'
    }
  );
};
```

## 🚀 Deployment Guide

### Production Environment Setup

#### 1. Environment Preparation
```bash
# Set production environment
export NODE_ENV=production

# Install production dependencies
npm ci --only=production

# Set up environment variables
cp env.example .env.production
# Edit .env.production with production values
```

#### 2. Database Migration
```bash
# Create production database
mysql -u root -p -e "CREATE DATABASE knotnetworks_prod CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Run database migrations (if using migration tool)
npm run migrate:prod
```

#### 3. PM2 Deployment
```bash
# Install PM2 globally
npm install -g pm2

# Start application with PM2
pm2 start src/server.js --name "knotnetworks-api" --env production

# Save PM2 configuration
pm2 save

# Set up PM2 startup script
pm2 startup

# Monitor application
pm2 monit
```

#### 4. Nginx Configuration
```nginx
server {
    listen 80;
    server_name api.knotnetworks.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### 5. SSL Certificate (Let's Encrypt)
```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d api.knotnetworks.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

### Docker Deployment

#### Dockerfile
```dockerfile
FROM node:18-alpine

# Create app directory
WORKDIR /app

# Install app dependencies
COPY package*.json ./
RUN npm ci --only=production

# Bundle app source
COPY . .

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# Change ownership
RUN chown -R nodejs:nodejs /app
USER nodejs

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:5000/health || exit 1

# Start application
CMD ["npm", "start"]
```

#### Docker Compose
```yaml
version: '3.8'

services:
  api:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - DB_HOST=mysql
      - DB_PORT=3306
      - DB_USER=knotnetworks
      - DB_PASSWORD=${DB_PASSWORD}
      - DB_NAME=knotnetworks_prod
    depends_on:
      - mysql
    restart: unless-stopped

  mysql:
    image: mysql:8.0
    environment:
      - MYSQL_ROOT_PASSWORD=${MYSQL_ROOT_PASSWORD}
      - MYSQL_DATABASE=knotnetworks_prod
      - MYSQL_USER=knotnetworks
      - MYSQL_PASSWORD=${DB_PASSWORD}
    volumes:
      - mysql_data:/var/lib/mysql
    ports:
      - "3306:3306"
    restart: unless-stopped

volumes:
  mysql_data:
```

## 🔒 Security Implementation

### Authentication Security
- **JWT Token Security**: Secure token generation with issuer and audience claims
- **Refresh Token Rotation**: Automatic refresh token rotation on use
- **Token Blacklisting**: Revoked tokens are stored and checked
- **Password Hashing**: bcrypt with configurable rounds (default: 12)
- **Rate Limiting**: Endpoint-specific rate limiting for authentication

### Input Validation
```javascript
// Example validation middleware
const validateRegistration = [
  body('firstName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('password')
    .isLength({ min: 8 })
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character'),
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Password confirmation does not match password');
      }
      return true;
    })
];
```

### Rate Limiting Configuration
```javascript
// Global rate limiting
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.'
  }
});

// Authentication rate limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later.'
  }
});

// Contact form rate limiting
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 3, // limit each IP to 3 submissions per windowMs
  message: {
    success: false,
    message: 'Too many contact form submissions, please try again later.'
  }
});
```

### CORS Configuration
```javascript
// Development CORS
app.use(cors({
  origin: true, // Allow all origins in development
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Production CORS
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
```

## 📊 Monitoring & Logging

### Health Check Endpoint
```http
GET /health
```

**Response:**
```json
{
  "success": true,
  "message": "KnotNetworks API is running",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development",
  "version": "1.0.0",
  "uptime": "2.5 hours",
  "database": "connected"
}
```

### Logging Configuration
```javascript
// Winston logger configuration
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'knotnetworks-api' },
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}
```

### Audit Logging
```javascript
// Audit log creation
const createAuditLog = async (userId, action, resourceType, resourceId, details, req) => {
  try {
    const auditLog = {
      id: uuidv4(),
      user_id: userId,
      action,
      resource_type: resourceType,
      resource_id: resourceId,
      details: JSON.stringify(details),
      ip_address: req.ip,
      user_agent: req.get('User-Agent'),
      created_at: new Date()
    };

    await pool.query(
      'INSERT INTO audit_logs (id, user_id, action, resource_type, resource_id, details, ip_address, user_agent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      Object.values(auditLog)
    );
  } catch (error) {
    console.error('Audit log creation failed:', error);
  }
};
```

## 🧪 Testing

### Unit Testing Setup
```bash
# Install testing dependencies
npm install --save-dev jest supertest @types/jest

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### API Testing Examples
```javascript
// Example test for registration endpoint
describe('POST /api/auth/register', () => {
  it('should register a new user successfully', async () => {
    const userData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phone: '+1234567890',
      address: '123 Main St',
      password: 'SecurePass123!',
      confirmPassword: 'SecurePass123!',
      terms: true
    };

    const response = await request(app)
      .post('/api/auth/register')
      .send(userData)
      .expect(201);

    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe(userData.email);
  });
});
```

## 📝 Available Scripts

```json
{
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js",
    "test": "jest",
    "test:coverage": "jest --coverage",
    "test:watch": "jest --watch",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "migrate": "node scripts/migrate.js",
    "seed": "node scripts/seed.js",
    "clear-email-verification": "node clear-email-verification.js",
    "fix-token-length": "node fix-token-length.js"
  }
}
```

## 📧 Email Service Configuration

### SMTP Configuration
```javascript
// Nodemailer configuration
const transporter = nodemailer.createTransporter({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: process.env.EMAIL_PORT === '465', // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});
```

### Email Templates
```javascript
// OTP Email Template
const sendOTPEmail = async (email, otp) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'KnotNetworks - Email Verification OTP',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Email Verification</h2>
        <p>Your verification code is: <strong style="font-size: 24px; color: #007bff;">${otp}</strong></p>
        <p>This code will expire in 10 minutes.</p>
        <p>If you didn't request this code, please ignore this email.</p>
      </div>
    `
  };

  return await transporter.sendMail(mailOptions);
};
```

## 🔄 API Response Format

### Standard Success Response
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    // Response data here
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Standard Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email address",
      "value": "invalid-email"
    }
  ],
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Pagination Response
```json
{
  "success": true,
  "message": "Data retrieved successfully",
  "data": {
    "items": [
      // Array of items
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 100,
      "totalPages": 10,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

## 🚨 Error Handling

### Global Error Handler
```javascript
// Global error handler
app.use((error, req, res, next) => {
  console.error('❌ Global error:', error);
  
  // Database connection errors
  if (error.code === 'ECONNREFUSED') {
    return res.status(503).json({
      success: false,
      message: 'Database connection failed. Please try again later.',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Service unavailable'
    });
  }

  // JWT errors
  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid token provided',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Authentication failed'
    });
  }

  // Validation errors
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: error.errors
    });
  }

  // Default error response
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});
```

## 📊 Performance Optimization

### Database Optimization
- **Connection Pooling**: Configured with optimal pool size
- **Indexed Queries**: Proper indexing on frequently queried columns
- **Prepared Statements**: Using parameterized queries for security and performance

### Caching Strategy
```javascript
// Example caching middleware
const cacheMiddleware = (duration) => {
  return (req, res, next) => {
    const key = `cache:${req.originalUrl}`;
    const cachedResponse = cache.get(key);
    
    if (cachedResponse) {
      return res.json(cachedResponse);
    }
    
    res.sendResponse = res.json;
    res.json = (body) => {
      cache.set(key, body, duration);
      res.sendResponse(body);
    };
    
    next();
  };
};
```

### Compression
```javascript
// Enable compression for all responses
app.use(compression({
  level: 6,
  threshold: 1024,
  filter: (req, res) => {
    if (req.headers['x-no-compression']) {
      return false;
    }
    return compression.filter(req, res);
  }
}));
```

## 🔧 Development Tools

### Nodemon Configuration
```json
{
  "watch": ["src"],
  "ext": "js,json",
  "ignore": ["node_modules", "logs"],
  "env": {
    "NODE_ENV": "development"
  },
  "delay": "1000"
}
```

### ESLint Configuration
```json
{
  "env": {
    "node": true,
    "es2021": true
  },
  "extends": ["eslint:recommended"],
  "parserOptions": {
    "ecmaVersion": 12,
    "sourceType": "module"
  },
  "rules": {
    "no-console": "warn",
    "no-unused-vars": "error",
    "prefer-const": "error"
  }
}
```

## 🤝 Contributing Guidelines

### Code Style
- Use ES6+ features
- Follow consistent naming conventions
- Add JSDoc comments for functions
- Use async/await for asynchronous operations
- Implement proper error handling

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/new-feature

# Create pull request
```

### Commit Message Format
```
type(scope): description

feat(auth): add OTP verification endpoint
fix(kyc): resolve validation error in business type
docs(readme): update installation instructions
style(server): format code according to style guide
refactor(database): optimize query performance
test(auth): add unit tests for login endpoint
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support & Troubleshooting

### Common Issues

#### Database Connection Issues
```bash
# Check MySQL service status
sudo systemctl status mysql

# Restart MySQL service
sudo systemctl restart mysql

# Check connection from Node.js
node -e "
const mysql = require('mysql2');
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'knotnetworks_db'
});
connection.connect((err) => {
  if (err) console.error('Connection failed:', err);
  else console.log('Database connected successfully');
  connection.end();
});
"
```

#### JWT Token Issues
```bash
# Check JWT secret configuration
echo $JWT_SECRET
echo $JWT_REFRESH_SECRET

# Generate new secrets if needed
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

#### Email Service Issues
```bash
# Test SMTP connection
node -e "
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransporter({
  host: 'smtp.hostinger.com',
  port: 465,
  secure: true,
  auth: {
    user: 'info@didroute.com',
    pass: 'your_password'
  }
});
transporter.verify((error, success) => {
  if (error) console.error('SMTP error:', error);
  else console.log('SMTP server is ready');
});
"
```

### Getting Help
- **Email Support**: support@knotnetworks.com
- **GitHub Issues**: Create an issue in the repository
- **Documentation**: Check this README and inline code comments
- **Logs**: Check application logs in `logs/` directory

## 🔄 Recent Updates

### v1.2.0 - Enhanced Security & Performance
- ✅ Added comprehensive rate limiting for all endpoints
- ✅ Implemented JWT token rotation and blacklisting
- ✅ Enhanced input validation with detailed error messages
- ✅ Added audit logging for all user actions
- ✅ Optimized database queries with proper indexing
- ✅ Added compression middleware for better performance
- ✅ Enhanced error handling with detailed error responses

### v1.1.0 - Contact Management System
- ✅ Added public and authenticated contact form submissions
- ✅ Implemented contact management for super admins
- ✅ Added email notifications for contact submissions
- ✅ Added contact status management (new, in_progress, resolved, closed)
- ✅ Added response tracking and admin notes
- ✅ Added rate limiting for contact submissions
- ✅ Added audit logging for contact actions

### v1.0.0 - Core Authentication & KYC
- ✅ Complete JWT-based authentication system
- ✅ Multi-factor authentication with email OTP
- ✅ Comprehensive KYC management system
- ✅ Super admin functionality with role-based access
- ✅ Email service integration with SMTP
- ✅ Security features (CORS, Helmet, rate limiting)
- ✅ Complete audit logging system
- ✅ Database schema with proper relationships
- ✅ Input validation and error handling
- ✅ Production-ready deployment configuration

---

**Built with ❤️ by the KnotNetworks Team**

For more information, visit [https://knotnetworks.com](https://knotnetworks.com)
```

This comprehensive README.md update includes:

1. **Detailed Architecture Overview** - Complete project structure and organization
2. **Comprehensive Installation Guide** - Step-by-step setup instructions
3. **Complete API Documentation** - All endpoints with request/response examples
4. **Database Schema** - Full SQL schema for all tables
5. **Security Implementation** - Detailed security features and configurations
6. **Deployment Guide** - Production deployment with PM2, Docker, and Nginx
7. **Monitoring & Logging** - Health checks and audit logging
8. **Testing Guidelines** - Unit testing setup and examples
9. **Performance Optimization** - Database and caching strategies
10. **Troubleshooting Guide** - Common issues and solutions
11. **Contributing Guidelines** - Code style and Git workflow
12. **Recent Updates** - Version history and changelog

The README now provides everything needed to understand, set up, deploy, and maintain the KnotNetworks backend API.

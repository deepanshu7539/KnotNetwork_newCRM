const jwtService = require('../services/jwtService');
const { pool } = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Authentication middleware
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = jwtService.extractTokenFromHeader(authHeader);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access token is required'
      });
    }

    // Verify token
    const decoded = jwtService.verifyAccessToken(token);
    
    // Check if user exists and is active
    const [users] = await pool.execute(
      'SELECT id, email, first_name, last_name, role, is_active, email_verified FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    const user = users[0];

    if (!user.is_active) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated'
      });
    }

    // Add user info to request
    req.user = {
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      role: user.role,
      emailVerified: user.email_verified
    };

    next();
  } catch (error) {
    if (error.message === 'Token expired') {
      return res.status(401).json({
        success: false,
        message: 'Token expired',
        code: 'TOKEN_EXPIRED'
      });
    } else if (error.message === 'Invalid token') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    } else {
      console.error('❌ Authentication error:', error.message);
      return res.status(500).json({
        success: false,
        message: 'Authentication failed'
      });
    }
  }
};

// Optional authentication middleware (doesn't fail if no token)
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = jwtService.extractTokenFromHeader(authHeader);

    if (!token) {
      return next();
    }

    const decoded = jwtService.verifyAccessToken(token);
    
    const [users] = await pool.execute(
      'SELECT id, email, first_name, last_name, role, is_active, email_verified FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length > 0 && users[0].is_active) {
      const user = users[0];
      req.user = {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role,
        emailVerified: user.email_verified
      };
    }

    next();
  } catch (error) {
    // Continue without authentication if token is invalid
    next();
  }
};

// Role-based authorization middleware
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions'
      });
    }

    next();
  };
};

// Email verification required middleware
const requireEmailVerification = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required'
    });
  }

  if (!req.user.emailVerified) {
    return res.status(403).json({
      success: false,
      message: 'Email verification required',
      code: 'EMAIL_VERIFICATION_REQUIRED'
    });
  }

  next();
};

// Rate limiting middleware for authentication endpoints
const authRateLimit = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false,
};

// Session management middleware
const manageSession = async (req, res, next) => {
  try {
    if (!req.user) {
      return next();
    }

    const sessionId = uuidv4();
    const ipAddress = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent');
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    // Store session in database
    await pool.execute(
      'INSERT INTO user_sessions (id, user_id, session_token, ip_address, user_agent, expires_at) VALUES (?, ?, ?, ?, ?, ?)',
      [sessionId, req.user.id, sessionId, ipAddress, userAgent, expiresAt]
    );

    // Add session info to request
    req.sessionId = sessionId;
    req.sessionExpiresAt = expiresAt;

    next();
  } catch (error) {
    console.error('❌ Session management error:', error.message);
    next(); // Continue even if session management fails
  }
};

// Audit logging middleware
const auditLog = (action, resourceType = null) => {
  return async (req, res, next) => {
    const originalSend = res.send;
    
    res.send = function(data) {
      // Log after response is sent
      setTimeout(async () => {
        try {
          const userId = req.user ? req.user.id : null;
          const ipAddress = req.ip || req.connection.remoteAddress;
          const userAgent = req.get('User-Agent');
          const resourceId = req.params.id || req.body.id || null;
          
          const details = {
            method: req.method,
            url: req.originalUrl,
            statusCode: res.statusCode,
            responseSize: data ? data.length : 0
          };

          await pool.execute(
            'INSERT INTO audit_logs (id, user_id, action, resource_type, resource_id, details, ip_address, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [uuidv4(), userId, action, resourceType, resourceId, JSON.stringify(details), ipAddress, userAgent]
          );
        } catch (error) {
          console.error('❌ Audit logging failed:', error.message);
        }
      }, 0);

      originalSend.call(this, data);
    };

    next();
  };
};

// Super admin authentication middleware
const authenticateSuperAdminToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = jwtService.extractTokenFromHeader(authHeader);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access token required'
      });
    }

    const decoded = jwtService.verifyAccessToken(token);
    
    // Check if user is super admin
    const [users] = await pool.execute(
      'SELECT id, is_super_admin FROM users WHERE id = ? AND is_super_admin = TRUE',
      [decoded.userId]
    );

    if (users.length === 0) {
      return res.status(403).json({
        success: false,
        message: 'Super admin access required'
      });
    }

    req.user = {
      id: decoded.userId,
      userType: 'super_admin'
    };
    
    next();
  } catch (error) {
    if (error.message === 'Token expired') {
      return res.status(401).json({
        success: false,
        message: 'Token expired',
        code: 'TOKEN_EXPIRED'
      });
    } else if (error.message === 'Invalid token') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    } else {
      console.error('❌ Super admin authentication error:', error.message);
      return res.status(500).json({
        success: false,
        message: 'Super admin authentication failed'
      });
    }
  }
};

module.exports = {
  authenticateToken,
  optionalAuth,
  authorizeRoles,
  requireEmailVerification,
  authRateLimit,
  manageSession,
  auditLog,
  authenticateSuperAdminToken
};

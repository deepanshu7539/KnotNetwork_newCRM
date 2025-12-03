const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

// JWT configuration
const JWT_SECRET = process.env.JWT_SECRET;
// Access token lifetime (configurable). Default extended from 15m to 2h
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '2h';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
// Refresh token lifetime (configurable)
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '30d';

// Generate access token with user type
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

// Generate refresh token with user type
const generateRefreshToken = (userId, userType = 'user') => {
  return jwt.sign(
    { userId, userType },
    process.env.JWT_REFRESH_SECRET,
    { 
      expiresIn: JWT_REFRESH_EXPIRES_IN,
      issuer: 'knotnetworks',
      audience: 'knotnetworks-users'
    }
  );
};

// Verify access token
const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET, {
      issuer: 'knotnetworks',
      audience: 'knotnetworks-users'
    });
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Token expired');
    } else if (error.name === 'JsonWebTokenError') {
      throw new Error('Invalid token');
    } else {
      throw new Error('Token verification failed');
    }
  }
};

// Verify refresh token
const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, JWT_REFRESH_SECRET, {
      issuer: 'knotnetworks',
      audience: 'knotnetworks-users'
    });
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Refresh token expired');
    } else if (error.name === 'JsonWebTokenError') {
      throw new Error('Invalid refresh token');
    } else {
      throw new Error('Refresh token verification failed');
    }
  }
};

// Decode token without verification (for logging purposes)
const decodeToken = (token) => {
  try {
    return jwt.decode(token);
  } catch (error) {
    console.error('❌ Token decode failed:', error.message);
    return null;
  }
};

// Generate token pair (access + refresh)
const generateTokenPair = (user) => {
  const accessToken = generateAccessToken(user.id, user.role || 'user');
  const refreshToken = generateRefreshToken(user.id, user.role || 'user');

  return {
    accessToken,
    refreshToken,
    expiresIn: JWT_EXPIRES_IN
  };
};

// Extract token from authorization header
const extractTokenFromHeader = (authHeader) => {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
};

// Get token expiration time
const getTokenExpirationTime = (token) => {
  try {
    const decoded = jwt.decode(token);
    return decoded ? new Date(decoded.exp * 1000) : null;
  } catch (error) {
    return null;
  }
};

// Check if token is expired
const isTokenExpired = (token) => {
  try {
    const decoded = jwt.decode(token);
    if (!decoded || !decoded.exp) return true;
    
    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.exp < currentTime;
  } catch (error) {
    return true;
  }
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  generateTokenPair,
  verifyAccessToken,
  verifyRefreshToken,
  decodeToken,
  extractTokenFromHeader,
  getTokenExpirationTime,
  isTokenExpired
};

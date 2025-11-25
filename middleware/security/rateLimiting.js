const rateLimit = require('express-rate-limit');
const { SECURITY_CONFIG } = require('../../src/config/security');

// General API rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: {
    status: 'error',
    message: 'Too many requests from this IP, please try again after 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Strict rate limiting for authentication endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: SECURITY_CONFIG.RATE_LIMIT.LOGIN_ATTEMPTS,
  message: {
    status: 'error',
    message: 'Too many login attempts from this IP, please try again after 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true, // Don't count successful requests
});

// Very strict rate limiting for admin creation
const adminCreationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // Only 5 admin creation attempts per hour
  message: {
    status: 'error',
    message: 'Too many admin creation attempts. Please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiting for verification endpoints
const verificationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: SECURITY_CONFIG.RATE_LIMIT.VERIFICATION_ATTEMPTS,
  message: {
    status: 'error',
    message: 'Too many verification attempts from this IP.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Password reset rate limiting
const passwordResetLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3, // Only 3 password reset attempts per hour
  message: {
    status: 'error',
    message: 'Too many password reset attempts. Please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = {
  apiLimiter,
  authLimiter,
  adminCreationLimiter,
  verificationLimiter,
  passwordResetLimiter
};
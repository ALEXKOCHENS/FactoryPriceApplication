const express = require('express');
const authController = require('../controllers/authController');
const { registerValidation, loginValidation, verifyEmailValidation } = require('../middleware/validation');
const advancedRateLimit = require('../middleware/advancedRateLimit');

const router = express.Router();

// Registration endpoint with strict rate limiting
router.post('/register', 
  advancedRateLimit.createLimiter('auth-register'),
  registerValidation,
  authController.register
);

// Email verification endpoint
router.post('/verify-email',
  advancedRateLimit.createLimiter('auth-verify'),
  verifyEmailValidation,
  authController.verifyEmail
);

// Login endpoint with brute force protection
router.post('/login',
  advancedRateLimit.createLimiter('auth-login'),
  loginValidation,
  authController.login
);

// Logout endpoint (no rate limit needed)
router.post('/logout', authController.logout);

// Resend verification code
router.post('/resend-verification',
  advancedRateLimit.createLimiter('auth-verify'),
  authController.resendVerification
);

module.exports = router;
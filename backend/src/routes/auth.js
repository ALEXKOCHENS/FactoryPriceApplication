const express = require("express");
const authController = require("../controllers/authController");
const {
  registerValidation,
  loginValidation,
  verifyEmailValidation,
} = require("../middleware/validation");
const advancedRateLimit = require("../middleware/advancedRateLimit");

const router = express.Router();

// Pre-registration endpoint with strict rate limiting
router.post(
  "/pre-register",
  advancedRateLimit.createLimiter("auth-register"),
  registerValidation,
  authController.preRegister
);

// Complete registration after OTP verification
router.post(
  "/complete-registration",
  advancedRateLimit.createLimiter("auth-verify"),
  authController.completeRegistration
);

// Legacy registration endpoint - redirects to pre-register
router.post(
  "/register",
  advancedRateLimit.createLimiter("auth-register"),
  registerValidation,
  authController.preRegister
);

// Email verification endpoint
router.post(
  "/verify-email",
  advancedRateLimit.createLimiter("auth-verify"),
  verifyEmailValidation,
  authController.verifyEmail
);

// Login endpoint with brute force protection
router.post(
  "/login",
  advancedRateLimit.createLimiter("auth-login"),
  loginValidation,
  authController.login
);

// Logout endpoint (no rate limit needed)
router.post("/logout", authController.logout);

// Resend verification code
router.post(
  "/resend-verification",
  advancedRateLimit.createLimiter("auth-verify"),
  authController.resendVerification
);

// Forgot password
router.post(
  "/forgot-password",
  advancedRateLimit.createLimiter("auth-register"),
  authController.forgotPassword
);

// Reset password
router.post(
  "/reset-password",
  advancedRateLimit.createLimiter("auth-verify"),
  authController.resetPassword
);

module.exports = router;

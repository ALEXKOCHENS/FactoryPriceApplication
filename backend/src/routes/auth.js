const express = require("express");
const userAuthController = require("../../../controllers/auth/userAuthController");
const advancedRateLimit = require("../middleware/advancedRateLimit");

const router = express.Router();

// Pre-registration endpoint with strict rate limiting
router.post(
  "/pre-register",
  advancedRateLimit.createLimiter("auth-register"),
  userAuthController.validateRegistration,
  userAuthController.preRegister
);

// Complete registration after OTP verification
router.post(
  "/verify-registration",
  advancedRateLimit.createLimiter("auth-verify"),
  userAuthController.verifyAndRegister
);

// Legacy registration endpoint - redirects to pre-register
router.post(
  "/register",
  advancedRateLimit.createLimiter("auth-register"),
  userAuthController.validateRegistration,
  userAuthController.preRegister
);

// Login endpoint with brute force protection
router.post(
  "/login",
  advancedRateLimit.createLimiter("auth-login"),
  userAuthController.login
);

// Token refresh endpoint
router.post(
  "/refresh-token",
  advancedRateLimit.createLimiter("auth-refresh"),
  userAuthController.refreshToken
);

// Logout endpoint
router.post("/logout", userAuthController.logout);

module.exports = router;

const rateLimit = require("express-rate-limit");

const createLimiter = (type) => {
  const configs = {
    "auth-register": {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 5, // 5 attempts per window
      message: { success: false, error: "Too many registration attempts" }
    },
    "auth-login": {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 10, // 10 attempts per window
      message: { success: false, error: "Too many login attempts" }
    },
    "auth-verify": {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 10, // 10 attempts per window
      message: { success: false, error: "Too many verification attempts" }
    },
    "admin": {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 20, // 20 attempts per window
      message: { success: false, error: "Too many admin requests" }
    },
    "api": {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100, // 100 requests per window
      message: { success: false, error: "Too many API requests" }
    }
  };

  const config = configs[type] || configs["api"];
  
  return rateLimit({
    windowMs: config.windowMs,
    max: config.max,
    message: config.message,
    standardHeaders: true,
    legacyHeaders: false
  });
};

const isBlocked = async (ip) => {
  // Simple implementation - in production use Redis
  return false;
};

module.exports = {
  createLimiter,
  isBlocked
};
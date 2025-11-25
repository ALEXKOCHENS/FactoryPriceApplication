const rateLimit = require('express-rate-limit');

const dashboardRateLimit = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 30, // limit each IP to 30 requests per windowMs
  message: {
    success: false,
    error: 'Too many dashboard requests, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const resetRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 3, // limit each IP to 3 reset requests per windowMs
  message: {
    success: false,
    error: 'Too many reset attempts, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = {
  dashboardRateLimit,
  resetRateLimit
};
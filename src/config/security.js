const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const xss = require("xss-clean");
const hpp = require("hpp");
const cors = require("cors");

// Rate limiting configuration
const createRateLimit = (windowMs, max, message) => ({
  windowMs,
  max,
  message: { error: message },
  standardHeaders: true,
  legacyHeaders: false,
});

const rateLimiting = {
  // Strict limit for auth endpoints
  auth: createRateLimit(
    15 * 60 * 1000,
    20,
    "Too many authentication attempts, please try again later."
  ),

  // General API limit
  general: createRateLimit(
    15 * 60 * 1000,
    100,
    "Too many requests from this IP, please try again later."
  ),

  // Strict limit for admin endpoints
  admin: createRateLimit(
    15 * 60 * 1000,
    30,
    "Too many admin requests, please try again later."
  ),
};

// CORS configuration
const corsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = process.env.ALLOWED_ORIGINS
      ? process.env.ALLOWED_ORIGINS.split(",")
      : ["http://localhost:3000", "http://localhost:5173", "http://localhost:3002"];

    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
};

// Security headers configuration
const helmetConfig = {
  crossOriginResourcePolicy: { policy: "cross-origin" },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdnjs.cloudflare.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
    },
  },
};

module.exports = {
  rateLimiting,
  corsOptions,
  helmetConfig,
  xss,
  hpp,
};

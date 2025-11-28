const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const path = require("path");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");
const userRoutes = require("./routes/users");
const appRoutes = require("./routes/app");
const advancedRateLimit = require("./middleware/advancedRateLimit");
const inputSanitizer = require("./middleware/inputSanitizer");
const csrfProtection = require("./middleware/csrfProtection");

const app = express();
const PORT = 3000; // Explicitly set to port 3000

// Trust proxy for Railway
app.set("trust proxy", 1);

// Comprehensive Helmet Security Configuration
app.use(
  helmet({
    // Content Security Policy
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://cdn.jsdelivr.net",
          "https://cdnjs.cloudflare.com",
          "https://unpkg.com",
        ],
        scriptSrcAttr: ["'unsafe-inline'"],
        styleSrcAttr: ["'unsafe-inline'"],
        imgSrc: [
          "'self'",
          "data:",
          "https:",
          "https://via.placeholder.com",
          "https://images.unsplash.com",
        ],
        fontSrc: ["'self'", "https://cdnjs.cloudflare.com"],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        frameSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        upgradeInsecureRequests: [],
      },
      reportOnly: false,
    },

    // Force HTTPS in production
    hsts: {
      maxAge: 31536000, // 1 year
      includeSubDomains: true,
      preload: true,
    },

    // Prevent clickjacking
    frameguard: {
      action: "deny",
    },

    // XSS Protection
    xssFilter: true,

    // Prevent MIME sniffing
    noSniff: true,

    // Referrer Policy
    referrerPolicy: {
      policy: "strict-origin-when-cross-origin",
    },

    // Hide X-Powered-By header
    hidePoweredBy: true,

    // Disable client-side caching
    noCache: process.env.NODE_ENV === "production",

    crossOriginEmbedderPolicy: false,
  })
);

// Smart CORS Configuration - Auto-detects Railway domain
function getAllowedOrigins() {
  const origins = [];

  if (process.env.NODE_ENV === "production") {
    // Auto-detect Railway domain
    const railwayDomain = process.env.RAILWAY_PUBLIC_DOMAIN;
    if (railwayDomain) {
      origins.push(`https://${railwayDomain}`);
    }

    // Add custom domains if set
    if (process.env.FRONTEND_URL) origins.push(process.env.FRONTEND_URL);
    if (process.env.ADMIN_URL) origins.push(process.env.ADMIN_URL);

    // Fallback Railway patterns
    origins.push("https://*.railway.app");
    origins.push("https://*.up.railway.app");
  } else {
    // Development origins
    origins.push(
      "http://localhost:3000",
      "http://127.0.0.1:5500",
      "http://localhost:8000"
    );
  }

  return origins;
}

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (mobile apps, Postman, etc.)
      if (!origin) return callback(null, true);

      const allowedOrigins = getAllowedOrigins();

      // Check exact matches
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // Check wildcard patterns for Railway
      const isRailwayDomain =
        origin.includes(".railway.app") || origin.includes(".up.railway.app");
      if (process.env.NODE_ENV === "production" && isRailwayDomain) {
        return callback(null, true);
      }

      console.log(`CORS blocked origin: ${origin}`);
      callback(new Error("Not allowed by CORS policy"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With",
      "X-CSRF-Token",
      "X-Admin-Token",
    ],
    exposedHeaders: ["X-RateLimit-Remaining", "X-RateLimit-Reset"],
    optionsSuccessStatus: 200,
    maxAge: 86400, // 24 hours
  })
);

// Body parsing middleware with security limits
app.use(
  express.json({
    limit: "1mb",
    verify: (req, res, buf) => {
      try {
        JSON.parse(buf);
      } catch (e) {
        res.status(400).json({ success: false, message: "Invalid JSON" });
        return;
      }
    },
  })
);
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

// Advanced Input Sanitization
app.use(inputSanitizer.sanitizeInput());

// CSRF Protection Setup
app.use(csrfProtection.setToken());

// IP Blocking Check
app.use(async (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;

  try {
    const isBlocked = await advancedRateLimit.isBlocked(ip);
    if (isBlocked) {
      console.log(`Blocked IP attempted access: ${ip}`);
      return res.status(403).json({
        success: false,
        message: "Access denied",
        type: "IP_BLOCKED",
      });
    }
    next();
  } catch (error) {
    console.error("IP check error:", error);
    next();
  }
});

// API routes with rate limiting
app.use("/api/auth", advancedRateLimit.createLimiter("auth-login"), authRoutes);
app.use("/api/admin", advancedRateLimit.createLimiter("admin"), adminRoutes);
app.use("/api/users", advancedRateLimit.createLimiter("api"), userRoutes);

// API info endpoint
app.get("/api", (req, res) => {
  const domain = req.get("host");
  const protocol =
    req.secure || req.headers["x-forwarded-proto"] === "https"
      ? "https"
      : "http";
  const baseUrl = `${protocol}://${domain}`;

  res.json({
    success: true,
    message: "FactoryPrice Authentication API",
    version: "1.0.0",
    domain: domain,
    baseUrl: baseUrl,
    environment: process.env.NODE_ENV || "development",
    endpoints: {
      register: "POST /api/auth/register",
      login: "POST /api/auth/login",
      verifyEmail: "POST /api/auth/verify-email",
      logout: "POST /api/auth/logout",
    },
    cors: {
      allowedOrigins: getAllowedOrigins(),
      note: "Railway domains are automatically allowed",
    },
  });
});

// Main application routes (serve frontend)
app.use("/", appRoutes);

// Serve static files (CSS, JS, images) from the public directory
app.use(express.static(path.join(__dirname, "../../public")));

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// Security headers middleware
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// Request logging for security
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const ip = req.ip || req.connection.remoteAddress;
  console.log(`[${timestamp}] ${req.method} ${req.path} - IP: ${ip}`);
  next();
});

// Error handling middleware
app.use((err, req, res, next) => {
  const timestamp = new Date().toISOString();
  const ip = req.ip || req.connection.remoteAddress;

  // Log security-related errors
  if (err.message.includes("CORS") || err.status === 429) {
    console.error(`[${timestamp}] SECURITY ALERT - IP: ${ip} - ${err.message}`);
  } else {
    console.error(`[${timestamp}] Error:`, err.message);
  }

  // Don't leak error details in production
  const message =
    process.env.NODE_ENV === "production"
      ? "Internal server error"
      : err.message;

  res.status(err.status || 500).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// 404 handler with security logging
app.use("*", (req, res) => {
  const timestamp = new Date().toISOString();
  const ip = req.ip || req.connection.remoteAddress;
  console.log(
    `[${timestamp}] 404 - IP: ${ip} - ${req.method} ${req.originalUrl}`
  );

  res.status(404).json({
    success: false,
    message: "Endpoint not found",
  });
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down gracefully");
  process.exit(0);
});

process.on("SIGINT", () => {
  console.log("SIGINT received, shutting down gracefully");
  process.exit(0);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`Security: Maximum protection enabled`);
  console.log(`Rate limiting: Active`);
});

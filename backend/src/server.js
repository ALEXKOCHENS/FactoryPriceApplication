// server.js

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
const voiceRoutes = require("./routes/voice");
const advancedRateLimit = require("./middleware/advancedRateLimit");
const inputSanitizer = require("./middleware/inputSanitizer");
const csrfProtection = require("./middleware/csrfProtection");

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.RAILWAY_PUBLIC_URL
  ? `https://${process.env.RAILWAY_PUBLIC_URL}`
  : `http://localhost:${PORT}`;

// Trust proxy for Railway
app.set("trust proxy", 1);

// === Helmet Security ===
app.use(
  helmet({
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
        connectSrc: ["'self'", "https://speech.googleapis.com"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        frameSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        upgradeInsecureRequests: [],
      },
      reportOnly: false,
    },
    hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
    frameguard: { action: "deny" },
    xssFilter: true,
    noSniff: true,
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    hidePoweredBy: true,
    noCache: process.env.NODE_ENV === "production",
    crossOriginEmbedderPolicy: false,
  })
);

// === CORS Configuration ===
function getAllowedOrigins() {
  const origins = [];
  if (process.env.NODE_ENV === "production") {
    if (process.env.RAILWAY_PUBLIC_DOMAIN)
      origins.push(`https://${process.env.RAILWAY_PUBLIC_DOMAIN}`);
    if (process.env.FRONTEND_URL) origins.push(process.env.FRONTEND_URL);
    if (process.env.ADMIN_URL) origins.push(process.env.ADMIN_URL);
    origins.push("https://*.railway.app", "https://*.up.railway.app");
  } else {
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
      if (!origin) return callback(null, true);
      const allowedOrigins = getAllowedOrigins();
      if (
        allowedOrigins.includes(origin) ||
        origin.includes(".railway.app") ||
        origin.includes(".up.railway.app")
      ) {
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
    maxAge: 86400,
  })
);

// === Middleware ===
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
app.use(inputSanitizer.sanitizeInput());
app.use(csrfProtection.setToken());

// IP Blocking
app.use(async (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  try {
    const isBlocked = await advancedRateLimit.isBlocked(ip);
    if (isBlocked) {
      console.log(`Blocked IP attempted access: ${ip}`);
      return res
        .status(403)
        .json({ success: false, message: "Access denied", type: "IP_BLOCKED" });
    }
    next();
  } catch (error) {
    console.error("IP check error:", error);
    next();
  }
});

// === Routes ===
app.use("/api/auth", advancedRateLimit.createLimiter("auth-login"), authRoutes);
app.use("/api/admin", advancedRateLimit.createLimiter("admin"), adminRoutes);
app.use("/api/users", advancedRateLimit.createLimiter("api"), userRoutes);
app.use("/api/voice", advancedRateLimit.createLimiter("api"), voiceRoutes);
app.use("/api", (req, res) => {
  res.json({
    success: true,
    message: "FactoryPrice Authentication API",
    version: "1.0.0",
    baseUrl: BASE_URL,
    environment: process.env.NODE_ENV || "development",
    endpoints: {
      register: "POST /api/auth/register",
      login: "POST /api/auth/login",
      verifyEmail: "POST /api/auth/verify-email",
      logout: "POST /api/auth/logout",
      voiceSearch: "POST /api/voice/search",
    },
    cors: {
      allowedOrigins: getAllowedOrigins(),
      note: "Railway domains are automatically allowed",
    },
  });
});
app.use("/", appRoutes);
app.use(express.static(path.join(__dirname, "../../public")));
app.get("/health", (req, res) =>
  res.json({ status: "OK", timestamp: new Date().toISOString() })
);

// === Security & Logging ===
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});
app.use((req, res, next) => {
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.path} - IP: ${
      req.ip || req.connection.remoteAddress
    }`
  );
  next();
});

// === Error Handling ===
app.use((err, req, res, next) => {
  const message =
    process.env.NODE_ENV === "production"
      ? "Internal server error"
      : err.message;
  res
    .status(err.status || 500)
    .json({
      success: false,
      message,
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
});
app.use("*", (req, res) =>
  res.status(404).json({ success: false, message: "Endpoint not found" })
);

// === Graceful Shutdown ===
process.on("SIGTERM", () =>
  console.log("SIGTERM received, container shutting down")
);
process.on("SIGINT", () => console.log("SIGINT received, shutting down"));

// === Start Server ===
const ensureSuperAdmin = require('../../scripts/ensure_super_admin');

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`Base URL: ${BASE_URL}`);
  console.log("Security: Maximum protection enabled");
  console.log("Rate limiting: Active");
  
  // Ensure super admin exists on startup
  await ensureSuperAdmin();
});

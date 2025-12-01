const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const xss = require("xss-clean");
const hpp = require("hpp");
const compression = require("compression");
const path = require("path");

const securityConfig = require("./config/security");
const { requestLogger } = require("../middleware/audit/requestLogger");
const errorHandler = require("../middleware/errorHandler");

// Import routes
const apiRoutes = require("../routes/api");

const app = express();

// Security middleware
app.use(helmet(securityConfig.helmetConfig));
app.use(cors(securityConfig.corsOptions));
app.use(xss());
app.use(hpp());
app.use(require("../middleware/security/sanitizeInput"));

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Compression
app.use(compression());

// Request logging
app.use(requestLogger);

// Static files
app.use(express.static(path.join(__dirname, '../public')));

// API routes
app.use("/api", apiRoutes);

// Main application routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/admin/adminlogin.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/login.html'));
});

app.get('/admin/set-password', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/admin/set-password.html'));
});

app.get('/admin/superadmin.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/admin/superadmin.html'));
});

app.get('/admin/financeadmin.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/admin/finaceadmin.html'));
});

app.get('/admin/productadmin.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/admin/productadmin.html'));
});

app.get('/admin/support.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/admin/support.html'));
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Handle 404
app.use("*", (req, res) => {
  res.status(404).json({
    status: "error",
    message: `Route ${req.originalUrl} not found`,
  });
});

// Error handling middleware
app.use(errorHandler);

module.exports = app;

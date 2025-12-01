const express = require("express");
const path = require("path");
const router = express.Router();

// Serve static files
router.use(express.static(path.join(__dirname, "../../../public")));

// Main application routes
router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../../../public/index.html"));
});

router.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../../../public/login.html"));
});

router.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "../../../public/register.html"));
});

// Admin routes
router.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "../../../public/admin/adminlogin.html"));
});

router.get("/admin/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../../../public/admin/adminlogin.html"));
});

router.get("/admin/superadmin", (req, res) => {
  res.sendFile(path.join(__dirname, "../../../public/admin/superadmin.html"));
});

module.exports = router;
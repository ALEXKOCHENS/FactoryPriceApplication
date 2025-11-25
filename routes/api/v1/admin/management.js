const express = require("express");
const router = express.Router();
const {
  getCurrentAdmin,
  getAllAdmins,
  getActiveAdmins,
  getSuspendedAdmins,
  updateAdminStatus
} = require("../../../../controllers/admin/adminManagementController");
const { authenticateAdmin } = require("../../../../middleware/auth/adminAuth");

// Get current admin
router.get("/me", authenticateAdmin, getCurrentAdmin);

// Get all admins
router.get("/", authenticateAdmin, getAllAdmins);

// Get active admins
router.get("/active", authenticateAdmin, getActiveAdmins);

// Get suspended admins  
router.get("/suspended", authenticateAdmin, getSuspendedAdmins);

// Update admin status
router.patch("/:adminId/status", authenticateAdmin, updateAdminStatus);

module.exports = router;
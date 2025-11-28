const express = require("express");
const router = express.Router();
const { authenticateAdmin } = require("../../../middleware/auth/adminAuth");
const dashboardController = require("../../../controllers/admin/dashboardController");
const adminManagementController = require("../../../controllers/admin/adminManagementController");
const userManagementController = require("../../../controllers/admin/userManagementController");
const productManagementController = require("../../../controllers/admin/productManagementController");

// Admin login
router.post("/login", (req, res) => {
  res.json({
    success: true,
    message: "Admin login endpoint",
    endpoint: "POST /admin/login",
  });
});

// Dashboard routes
router.get(
  "/dashboard/stats",
  authenticateAdmin,
  dashboardController.getDashboardStats.bind(dashboardController)
);
router.get(
  "/dashboard/activity",
  authenticateAdmin,
  dashboardController.getRecentActivity.bind(dashboardController)
);
router.get(
  "/dashboard/sales-chart",
  authenticateAdmin,
  dashboardController.getSalesChartData.bind(dashboardController)
);
router.post(
  "/dashboard/reset-metric",
  authenticateAdmin,
  dashboardController.resetMetric.bind(dashboardController)
);

// Admin management routes
router.get("/admins", adminManagementController.getAllAdmins);
router.put("/admins/:adminId", adminManagementController.updateAdminStatus);

// User management routes - simplified for now
router.get("/users", (req, res) => {
  res.json({ success: true, message: "Users endpoint", data: [] });
});

// Product management routes - simplified for now
router.get("/products", (req, res) => {
  res.json({ success: true, message: "Products endpoint", data: [] });
});

// Legacy routes for compatibility
router.get("/dashboard", (req, res) => {
  res.json({
    success: true,
    message: "Admin dashboard",
    endpoint: "GET /admin/dashboard",
  });
});

// Admin settings
router.get("/settings", (req, res) => {
  res.json({
    success: true,
    message: "Admin settings",
    endpoint: "GET /admin/settings",
  });
});

module.exports = router;

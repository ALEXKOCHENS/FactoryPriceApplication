const express = require("express");
const router = express.Router();
const verifyAdminToken = require("../../../middleware/adminAuth");
const dashboardController = require("../../../controllers/admin/dashboardController");
const adminController = require("../../../controllers/auth/adminController");
const newAdminController = require("../controllers/adminController");

// Admin login
router.post("/login", adminController.adminLogin);

// Dashboard routes - use new controller with real data
if (newAdminController.getDashboardStats) {
  router.get("/dashboard/stats", verifyAdminToken, newAdminController.getDashboardStats);
  router.get("/users/stats", verifyAdminToken, newAdminController.getUserStats);
  router.get("/admins/stats", verifyAdminToken, newAdminController.getAdminStats);
  router.get("/users/recent", verifyAdminToken, newAdminController.getRecentUsers);
  router.get("/users/:id", verifyAdminToken, newAdminController.getUserDetails);
} else {
  // Fallback to original dashboard controller
  router.get("/dashboard/stats", verifyAdminToken, dashboardController.getDashboardStats);
  router.get("/users/stats", verifyAdminToken, dashboardController.getUserStats);
  router.get("/admins/stats", verifyAdminToken, dashboardController.getAdminStats);
}

// Admin management routes
router.get("/admins", verifyAdminToken, (req, res) => {
  res.json({ success: true, message: "Admins endpoint", data: [] });
});

// Test endpoints for dashboard (no auth for testing)
router.get("/test-stats", async (req, res) => {
  try {
    const knex = require('../../../src/config/database');
    
    const userCount = await knex('users').count('id as count').first();
    const adminCount = await knex('admins').count('id as count').first();
    const orderCount = await knex('orders').count('id as count').first();
    
    res.json({
      success: true,
      stats: {
        users: parseInt(userCount.count) || 0,
        admins: parseInt(adminCount.count) || 0,
        orders: parseInt(orderCount.count) || 0
      }
    });
  } catch (error) {
    console.error('Test stats error:', error);
    res.status(500).json({ success: false, message: 'Failed to load stats' });
  }
});

router.post("/delete-test-users", async (req, res) => {
  try {
    const knex = require('../../../src/config/database');
    
    // Delete users with test emails
    await knex('users')
      .where('email', 'like', 'test%@example.com')
      .orWhere('email', 'like', 'testdashboard@example.com')
      .del();
    
    res.json({ success: true, message: 'Test users deleted' });
  } catch (error) {
    console.error('Delete test users error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete test users' });
  }
});

// User management routes
router.get("/users", verifyAdminToken, (req, res) => {
  res.json({ success: true, message: "Users endpoint", data: [] });
});

module.exports = router;

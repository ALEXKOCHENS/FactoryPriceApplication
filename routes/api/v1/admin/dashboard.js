const express = require('express');
const router = express.Router();
const dashboardController = require('../../../../controllers/admin/dashboardController');
const { authenticateAdmin } = require('../../../../middleware/auth/adminAuth');
const { dashboardRateLimit, resetRateLimit } = require('../../../../middleware/rateLimit');

// Dashboard statistics
router.get('/stats', dashboardRateLimit, authenticateAdmin, (req, res) => dashboardController.getDashboardStats(req, res));

// Sales chart data
router.get('/sales-chart', dashboardRateLimit, authenticateAdmin, (req, res) => dashboardController.getSalesChartData(req, res));

// Recent activity
router.get('/activity', dashboardRateLimit, authenticateAdmin, (req, res) => dashboardController.getRecentActivity(req, res));

// Top selling products
router.get('/top-products', dashboardRateLimit, authenticateAdmin, (req, res) => dashboardController.getTopProducts(req, res));

// Reset metric to zero
router.post('/reset-metric', resetRateLimit, authenticateAdmin, (req, res) => dashboardController.resetMetric(req, res));

module.exports = router;
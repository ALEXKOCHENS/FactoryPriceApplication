const express = require('express');
const router = express.Router();

// Import v1 routes
const authRoutes = require('./v1/auth');
const adminInviteRoutes = require('./v1/admin/invites');
const adminManagementRoutes = require('./v1/admin/management');
const adminDashboardRoutes = require('./v1/admin/dashboard');

// API versioning
router.use('/v1/auth', authRoutes);
router.use('/v1/admin/invites', adminInviteRoutes);
router.use('/v1/admin/management', adminManagementRoutes);
router.use('/v1/admin/dashboard', adminDashboardRoutes);

// API info endpoint
router.get('/', (req, res) => {
  res.json({
    message: 'Factory Price Enterprise API',
    version: '1.0.0',
    status: 'active',
    endpoints: {
      auth: '/api/v1/auth',
      health: '/health'
    }
  });
});

module.exports = router;
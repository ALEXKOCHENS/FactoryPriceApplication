const express = require('express');
const router = express.Router();

// Import auth route modules
const userAuthRoutes = require('./users');
const adminAuthRoutes = require('./admin');

// Mount auth routes
router.use('/users', userAuthRoutes);
router.use('/admin', adminAuthRoutes);

module.exports = router;
const express = require('express');
const router = express.Router();

// User profile
router.get('/profile', (req, res) => {
  res.json({
    success: true,
    message: 'User profile',
    endpoint: 'GET /users/profile'
  });
});

// User dashboard
router.get('/dashboard', (req, res) => {
  res.json({
    success: true,
    message: 'User dashboard',
    endpoint: 'GET /users/dashboard'
  });
});

// User orders
router.get('/orders', (req, res) => {
  res.json({
    success: true,
    message: 'User orders',
    endpoint: 'GET /users/orders'
  });
});

// User settings
router.get('/settings', (req, res) => {
  res.json({
    success: true,
    message: 'User settings',
    endpoint: 'GET /users/settings'
  });
});

module.exports = router;
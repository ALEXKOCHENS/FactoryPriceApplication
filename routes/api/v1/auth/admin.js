const express = require('express');
const router = express.Router();
const { adminLogin, adminRefreshToken } = require('../../../../controllers/auth/adminController');

// Admin authentication routes
router.post('/login', adminLogin);
router.post('/refresh-token', adminRefreshToken);

router.post('/logout', (req, res) => {
  res.json({ success: true, message: 'Admin logged out successfully' });
});

router.post('/invite', (req, res) => {
  res.json({ message: 'Admin invite endpoint - to be implemented' });
});

router.post('/verify-invite', (req, res) => {
  res.json({ message: 'Admin verify invite endpoint - to be implemented' });
});

module.exports = router;
const express = require('express');
const router = express.Router();
const { register, login, refreshToken, logout } = require('../../../../controllers/auth/userAuthController');

// User authentication routes
router.post('/register', register);
router.post('/login', login);
router.post('/refresh-token', refreshToken);

router.post('/logout', logout);

router.post('/forgot-password', (req, res) => {
  res.json({ message: 'Forgot password endpoint - to be implemented' });
});

router.post('/reset-password', (req, res) => {
  res.json({ message: 'Reset password endpoint - to be implemented' });
});

module.exports = router;
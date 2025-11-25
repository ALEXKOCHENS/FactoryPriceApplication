const express = require('express');
const path = require('path');
const router = express.Router();

// Serve main application pages
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../../../public/index.html'));
});

router.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../../../public/login.html'));
});

router.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, '../../../public/register.html'));
});

router.get('/verify-email', (req, res) => {
  res.sendFile(path.join(__dirname, '../../../public/verify-email.html'));
});

router.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../../../public/useracc.html'));
});

module.exports = router;
const express = require('express');
const router = express.Router();
const { createAdminInvite, setAdminPassword, firstTimeLogin, getAllAdmins } = require('../../../../controllers/auth/adminInviteController');
const { verifyAdminToken } = require('../../../../middleware/auth/verifyToken');

// Super Admin creates new admin invite
router.post('/create', verifyAdminToken, createAdminInvite);

// Admin sets password via verification link
router.post('/set-password', setAdminPassword);

// First-time admin login
router.post('/first-login', firstTimeLogin);

// Get all admins (for Super Admin dashboard)
router.get('/list', verifyAdminToken, getAllAdmins);

module.exports = router;
const express = require('express');
const AdminController = require('../controllers/auth/adminController');
const authenticateToken = require('../middleware/auth/verifyToken');
const { requireSuperAdmin, requireAdmin } = require('../middleware/auth/verifyRoles');
const { authLimiter, adminCreationLimiter, verificationLimiter } = require('../middleware/security/rateLimiting');

const router = express.Router();

// Public routes (no authentication required)
router.post('/login', authLimiter, AdminController.adminLogin);
router.post('/refresh', AdminController.adminRefreshToken);

// Protected routes (authentication required)
router.use(authenticateToken);
router.use(requireAdmin);

// Admin management routes (Super Admin only)
router.post('/create', requireSuperAdmin, adminCreationLimiter, AdminController.createAdmin);
router.get('/list', requireSuperAdmin, AdminController.getAllAdmins);
router.patch('/suspend/:adminId', requireSuperAdmin, AdminController.suspendAdmin);

// Health check for admin routes
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Admin routes are working',
    user: {
      id: req.user.id,
      email: req.user.email,
      role: req.user.role
    }
  });
});

module.exports = router;
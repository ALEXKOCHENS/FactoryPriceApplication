const jwt = require('jsonwebtoken');
const knex = require('../backend/src/config/database');

const verifyAdminToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Admin access token required'
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_ADMIN_SECRET);
    
    // Check if admin exists and is active
    const admin = await knex('admins')
      .select('id', 'username', 'email', 'role_id', 'is_active', 'is_locked')
      .where({ id: decoded.adminId })
      .first();

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Admin not found'
      });
    }

    if (!admin.is_active) {
      return res.status(401).json({
        success: false,
        message: 'Admin account is inactive'
      });
    }

    if (admin.is_locked) {
      return res.status(401).json({
        success: false,
        message: 'Admin account is locked'
      });
    }

    // Add admin info to request
    req.admin = admin;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Admin token expired'
      });
    } else if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid admin token'
      });
    } else {
      console.error('Admin auth error:', error);
      return res.status(500).json({
        success: false,
        message: 'Authentication failed'
      });
    }
  }
};

module.exports = verifyAdminToken;
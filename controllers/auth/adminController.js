const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const knex = require('../../backend/src/config/database');

const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required'
      });
    }

    // Find admin by username or email
    const admin = await knex('admins')
      .select('id', 'username', 'email', 'password_hash', 'role_id', 'is_active', 'is_locked', 'failed_login_attempts')
      .where('username', username)
      .orWhere('email', username)
      .first();

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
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

    // Verify password
    const isValidPassword = await bcrypt.compare(password, admin.password_hash);
    if (!isValidPassword) {
      // Increment failed attempts
      await knex('admins')
        .where({ id: admin.id })
        .increment('failed_login_attempts', 1);

      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Reset failed attempts and update last login
    await knex('admins')
      .where({ id: admin.id })
      .update({
        failed_login_attempts: 0,
        last_login_at: knex.fn.now(),
        last_ip: req.ip || req.connection.remoteAddress
      });

    // Generate JWT token
    const token = jwt.sign(
      { 
        adminId: admin.id,
        username: admin.username,
        roleId: admin.role_id
      },
      process.env.JWT_ADMIN_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      admin: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
        roleId: admin.role_id
      },
      token
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed'
    });
  }
};

module.exports = {
  adminLogin
};
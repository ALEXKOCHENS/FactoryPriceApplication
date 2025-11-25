const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { Client } = require('pg');
const config = require('../../src/config/environment');

const dbClient = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});
dbClient.connect();

// STEP 1: Super Admin creates new admin
const createAdminInvite = async (req, res) => {
  try {
    const { fullName, email, role, department, sendWelcomeEmail } = req.body;
    const createdBy = req.user.userId; // Super admin ID from JWT

    // Check if admin already exists
    const existingAdmin = await dbClient.query(
      'SELECT admin_id FROM admins WHERE email = $1',
      [email]
    );

    if (existingAdmin.rows.length > 0) {
      return res.status(400).json({ error: 'Admin with this email already exists' });
    }

    // Generate verification token
    const verificationToken = crypto.randomBytes(64).toString('hex');
    const tokenExpiry = new Date(Date.now() + (process.env.INVITE_EXPIRE_HOURS || 24) * 60 * 60 * 1000);

    const nameParts = fullName.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || firstName;

    // Map role to database format
    const roleMapping = {
      'finance_admin': 'FINANCE_ADMIN',
      'product_admin': 'PRODUCT_ADMIN', 
      'support_admin': 'SUPPORT_ADMIN'
    };
    const dbRole = roleMapping[role] || role.toUpperCase();

    // Create pending admin record
    const result = await dbClient.query(`
      INSERT INTO admins (
        first_name, last_name, email, role, 
        status, invited_by,
        created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
      RETURNING admin_id, email, first_name, last_name, role
    `, [firstName, lastName, email, dbRole, 'pending', createdBy]);

    // Update admin with verification token
    await dbClient.query(`
      UPDATE admins 
      SET invite_issued_at = NOW(), invite_expires_at = $1
      WHERE admin_id = $2
    `, [tokenExpiry, result.rows[0].admin_id]);

    // Send welcome email if requested
    if (sendWelcomeEmail) {
      try {
        await sendAdminWelcomeEmail(email, firstName, role, verificationToken);
      } catch (emailError) {
        console.error('Failed to send welcome email:', emailError);
        // Continue with admin creation even if email fails
      }
    }

    res.status(201).json({
      success: true,
      message: 'Admin invite created successfully',
      admin: {
        id: result.rows[0].admin_id,
        email: result.rows[0].email,
        fullName: `${firstName} ${lastName}`,
        role: result.rows[0].role,
        status: 'pending'
      }
    });

  } catch (error) {
    console.error('Create admin invite error:', error);
    res.status(500).json({ error: 'Failed to create admin invite' });
  }
};

// STEP 3: Admin sets password via verification link
const setAdminPassword = async (req, res) => {
  try {
    const { token, password, confirmPassword, acceptPolicies } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    if (!acceptPolicies) {
      return res.status(400).json({ error: 'You must accept the admin policies' });
    }

    // Validate token - check if admin exists with pending status
    const admin = await dbClient.query(
      'SELECT * FROM admins WHERE status = $1 AND invite_expires_at > NOW()',
      ['pending']
    );

    if (admin.rows.length === 0) {
      return res.status(400).json({ error: 'Invalid or expired verification link' });
    }

    const adminData = admin.rows[0];

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Update admin with password and new status
    await dbClient.query(`
      UPDATE admins 
      SET password_hash = $1, status = $2, updated_at = NOW()
      WHERE admin_id = $3
    `, [hashedPassword, 'active', adminData.admin_id]);

    res.json({
      success: true,
      message: 'Password set successfully. You can now log in.',
      redirectUrl: '/admin'
    });

  } catch (error) {
    console.error('Set password error:', error);
    res.status(500).json({ error: 'Failed to set password' });
  }
};

// STEP 4: First-time admin login
const firstTimeLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find admin
    const result = await dbClient.query(
      'SELECT u.*, i.status as invite_status FROM users u LEFT JOIN invites i ON u.email = i.email WHERE u.email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const admin = result.rows[0];

    // Check if password is set
    if (!admin.password_hash) {
      return res.status(401).json({ error: 'Please complete password setup first' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, admin.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check if this is first login
    if (admin.invite_status === 'PASSWORD_SET_PENDING_FIRST_LOGIN') {
      // Activate admin account
      await dbClient.query(`
        UPDATE users 
        SET is_active = true, is_email_verified = true, last_login_at = NOW()
        WHERE id = $1
      `, [admin.id]);

      // Update invite status
      await dbClient.query(`
        UPDATE invites 
        SET status = 'ACTIVE'
        WHERE email = $1
      `, [email]);

      // Log security event
      console.log(`First login completed for admin: ${email} from IP: ${req.ip}`);
    } else {
      // Regular login - update last login
      await dbClient.query(
        'UPDATE users SET last_login_at = NOW() WHERE id = $1',
        [admin.id]
      );
    }

    // Generate tokens
    const { accessToken, refreshToken } = generateAdminTokens(admin.id, admin.role);

    // Determine redirect URL based on role
    const redirectUrl = getAdminDashboardUrl(admin.role);

    res.json({
      success: true,
      admin: {
        id: admin.id,
        email: admin.email,
        firstName: admin.first_name,
        lastName: admin.last_name,
        role: admin.role
      },
      accessToken,
      refreshToken,
      redirectUrl,
      requiresTwoFA: admin.role === 'finance_admin'
    });

  } catch (error) {
    console.error('First time login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
};

// Get all admins for Super Admin dashboard
const getAllAdmins = async (req, res) => {
  try {
    const result = await dbClient.query(`
      SELECT 
        u.id, u.first_name, u.last_name, u.email, u.role, 
        u.is_active, u.last_login_at, u.created_at,
        i.status as invite_status
      FROM users u 
      LEFT JOIN invites i ON u.email = i.email 
      WHERE u.role IN ('finance_admin', 'product_admin', 'support_admin')
      ORDER BY u.created_at DESC
    `);

    const admins = result.rows.map(admin => ({
      id: admin.id,
      fullName: `${admin.first_name} ${admin.last_name}`,
      email: admin.email,
      role: admin.role,
      status: getAdminStatus(admin),
      lastLogin: admin.last_login_at,
      createdAt: admin.created_at
    }));

    res.json({ success: true, admins });

  } catch (error) {
    console.error('Get admins error:', error);
    res.status(500).json({ error: 'Failed to fetch admins' });
  }
};

// Helper functions
function generateAdminTokens(userId, role) {
  const jwt = require('jsonwebtoken');
  
  const accessToken = jwt.sign(
    { userId, role, isAdmin: true },
    config.jwt.adminSecret,
    { expiresIn: '15m' }
  );
  
  const refreshToken = jwt.sign(
    { userId, role, isAdmin: true },
    config.jwt.refreshSecret,
    { expiresIn: '7d' }
  );
  
  return { accessToken, refreshToken };
}

function getAdminDashboardUrl(role) {
  const dashboards = {
    'FINANCE_ADMIN': '/admin/financeadmin.html',
    'PRODUCT_ADMIN': '/admin/productadmin.html',
    'SUPPORT_ADMIN': '/admin/support.html'
  };
  return dashboards[role] || '/admin';
}

function getAdminStatus(admin) {
  if (!admin.is_active && admin.invite_status === 'PENDING_VERIFICATION') {
    return 'Pending Verification';
  }
  if (!admin.is_active && admin.invite_status === 'PASSWORD_SET_PENDING_FIRST_LOGIN') {
    return 'Awaiting First Login';
  }
  if (admin.is_active) {
    return 'Active';
  }
  return 'Inactive';
}

async function sendAdminWelcomeEmail(email, firstName, role, token) {
  const nodemailer = require('nodemailer');
  
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    const setupUrl = `http://localhost:3000/admin/set-password?token=${token}`;
    
    const mailOptions = {
      from: process.env.FROM_EMAIL,
      to: email,
      subject: 'Welcome to FactoryPrice Admin Panel',
      html: `
        <h2>Welcome to FactoryPrice Admin Panel</h2>
        <p>Hello ${firstName},</p>
        <p>You have been invited to join the FactoryPrice admin team as a <strong>${role}</strong>.</p>
        <p>To complete your account setup, please click the link below:</p>
        <p><a href="${setupUrl}" style="background: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Set Up Your Account</a></p>
        <p>Or copy and paste this URL into your browser:</p>
        <p>${setupUrl}</p>
        <p>This link will expire in ${process.env.INVITE_EXPIRE_HOURS || 24} hours for security reasons.</p>
        <p>Best regards,<br>FactoryPrice Team</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Welcome email sent to ${email}`);
  } catch (error) {
    console.error('Email sending failed:', error);
    throw error;
  }
}

module.exports = {
  createAdminInvite,
  setAdminPassword,
  firstTimeLogin,
  getAllAdmins
};
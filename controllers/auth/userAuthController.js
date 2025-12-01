const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { body, validationResult } = require('express-validator');

const config = require('../../src/config/environment');
const knex = require('../../src/config/database');
const emailService = require('../../backend/services/emailService');

// Constants
const MAX_LOGIN_ATTEMPTS = parseInt(process.env.MAX_LOGIN_ATTEMPTS) || 5;
const LOCKOUT_TIME_MINUTES = parseInt(process.env.LOCKOUT_TIME_MINUTES) || 30;
const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS) || 12;
const OTP_EXPIRY_MINUTES = 20;

// Generate secure OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Generate secure tokens
const generateSecureToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

const generateTokens = async (userId, role, req) => {
  const accessToken = jwt.sign(
    { userId, role },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
  
  const refreshToken = jwt.sign(
    { userId, role, tokenId: crypto.randomUUID() },
    config.jwt.refreshSecret,
    { expiresIn: config.jwt.refreshExpiresIn }
  );

  // Calculate expiry date
  const expiresInDays = parseInt(config.jwt.refreshExpiresIn) || 7;
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + expiresInDays);
  
  // Store refresh token in DB with device info
  await knex('refresh_tokens').insert({
    user_id: userId,
    token: crypto.createHash('sha256').update(refreshToken).digest('hex'), // Hash token for security
    expires_at: expiresAt,
    device_info: req.get('User-Agent') || 'Unknown',
    ip_address: req.ip || req.connection.remoteAddress
  });
  
  return { accessToken, refreshToken };
};

// Validation middleware
const validateRegistration = [
  body('name')
    .trim()
    .isLength({ min: 2 })
    .withMessage('Name must be at least 2 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 5 })
    .withMessage('Password must be at least 5 characters'),
  body('phone')
    .optional()
    .matches(/^(077|078|0700|0701|0702|0703|0704|0705|0706)\d{7}$/)
    .withMessage('Please provide a valid Ugandan phone number')
];

const preRegister = async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, email, password, phone } = req.body;
    
    // Check if user already exists
    const existingUser = await knex('users').where({ email }).first();
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email already exists'
      });
    }
    
    // Generate OTP and temporary token
    const verificationCode = generateOTP();
    const tempToken = generateSecureToken();
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
    
    // Hash password with salt
    const salt = await bcrypt.genSalt(BCRYPT_ROUNDS);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Store temporary registration data
    await knex('temp_registrations').insert({
      temp_token: tempToken,
      email,
      full_name: name,
      password_hash: hashedPassword,
      salt,
      phone,
      verification_code: verificationCode,
      expires_at: expiresAt,
      ip_address: req.ip || req.connection.remoteAddress
    }).onConflict('email').merge();
    
    // Send verification email
    try {
      const [firstName, ...lastNameParts] = name.split(' ');
      const lastName = lastNameParts.join(' ');
      
      await emailService.sendUserOTPEmail({
        email,
        first_name: firstName,
        last_name: lastName,
        verificationCode
      });
    } catch (emailError) {
      console.error('Failed to send verification email:', emailError);
      // Continue with registration even if email fails
    }
    
    res.status(200).json({
      success: true,
      message: 'Verification code sent to your email',
      data: {
        tempToken,
        email,
        expiresAt,
        verificationCode // Remove this in production
      }
    });
  } catch (error) {
    console.error('Pre-registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again.'
    });
  }
};

const verifyAndRegister = async (req, res) => {
  try {
    const { tempToken, verificationCode } = req.body;
    
    if (!tempToken || !verificationCode) {
      return res.status(400).json({
        success: false,
        message: 'Verification code and token are required'
      });
    }
    
    // Find temporary registration
    const tempReg = await knex('temp_registrations')
      .where({ temp_token: tempToken })
      .andWhere('expires_at', '>', new Date())
      .first();
    
    if (!tempReg) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired verification token'
      });
    }
    
    if (tempReg.verification_code !== verificationCode) {
      // Increment failed attempts
      await knex('temp_registrations')
        .where({ temp_token: tempToken })
        .increment('failed_attempts', 1);
      
      return res.status(400).json({
        success: false,
        message: 'Invalid verification code'
      });
    }
    
    // Create user account
    const [user] = await knex('users')
      .insert({
        full_name: tempReg.full_name,
        email: tempReg.email,
        password_hash: tempReg.password_hash,
        salt: tempReg.salt,
        phone: tempReg.phone,
        is_active: true,
        is_email_verified: true,
        last_login_at: knex.fn.now(),
        last_ip: req.ip || req.connection.remoteAddress
      })
      .returning(['id', 'email', 'full_name', 'phone', 'is_active', 'is_email_verified']);
    
    // Clean up temporary registration
    await knex('temp_registrations').where({ temp_token: tempToken }).del();
    
    // Generate tokens
    const { accessToken, refreshToken } = await generateTokens(user.id, 'customer', req);
    
    // Send welcome email
    try {
      const [firstName, ...lastNameParts] = user.full_name.split(' ');
      const lastName = lastNameParts.join(' ');
      
      await emailService.sendUserWelcomeEmail({
        email: user.email,
        first_name: firstName,
        last_name: lastName
      });
    } catch (emailError) {
      console.error('Failed to send welcome email:', emailError);
    }
    
    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      user: {
        id: user.id,
        email: user.email,
        name: user.full_name,
        phone: user.phone,
        isEmailVerified: user.is_email_verified
      },
      accessToken,
      refreshToken
    });
  } catch (error) {
    console.error('Registration verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Account creation failed. Please try again.'
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }
    
    // Find user
    const user = await knex('users')
      .select('id', 'email', 'password_hash', 'full_name', 'is_active', 'is_email_verified', 
              'failed_login_attempts', 'is_locked', 'locked_until', 'two_factor_enabled')
      .where({ email: email.toLowerCase() })
      .first();
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Check if account is locked
    if (user.is_locked && user.locked_until && new Date() < new Date(user.locked_until)) {
      const lockTimeRemaining = Math.ceil((new Date(user.locked_until) - new Date()) / (1000 * 60));
      return res.status(423).json({
        success: false,
        message: `Account is locked. Try again in ${lockTimeRemaining} minutes.`,
        type: 'ACCOUNT_LOCKED'
      });
    }
    
    // Check if account is active
    if (!user.is_active) {
      return res.status(401).json({
        success: false,
        message: 'Account is inactive. Please contact support.'
      });
    }
    
    // Check if email is verified
    if (!user.is_email_verified) {
      return res.status(401).json({
        success: false,
        message: 'Please verify your email address before logging in.',
        type: 'EMAIL_NOT_VERIFIED'
      });
    }
    
    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      // Increment failed login attempts
      const newFailedAttempts = user.failed_login_attempts + 1;
      const updateData = { failed_login_attempts: newFailedAttempts };
      
      // Lock account if max attempts reached
      if (newFailedAttempts >= MAX_LOGIN_ATTEMPTS) {
        updateData.is_locked = true;
        updateData.locked_until = new Date(Date.now() + LOCKOUT_TIME_MINUTES * 60 * 1000);
      }
      
      await knex('users').where({ id: user.id }).update(updateData);
      
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
        attemptsRemaining: Math.max(0, MAX_LOGIN_ATTEMPTS - newFailedAttempts)
      });
    }
    
    // Reset failed attempts and unlock account on successful login
    await knex('users').where({ id: user.id }).update({
      failed_login_attempts: 0,
      is_locked: false,
      locked_until: null,
      last_login_at: knex.fn.now(),
      last_ip: req.ip || req.connection.remoteAddress
    });
    
    // Generate tokens
    const { accessToken, refreshToken } = await generateTokens(user.id, 'customer', req);
    
    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        name: user.full_name,
        isEmailVerified: user.is_email_verified,
        twoFactorEnabled: user.two_factor_enabled
      },
      accessToken,
      refreshToken
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed. Please try again.'
    });
  }
};

const refreshToken = async (req, res) => {
  try {
    const { refreshToken: token } = req.body;
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token required'
      });
    }
    
    // Verify token signature
    const decoded = jwt.verify(token, config.jwt.refreshSecret);
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    // Check if token exists in DB and is valid
    const storedToken = await knex('refresh_tokens')
      .where({ token: hashedToken })
      .andWhere('revoked', false)
      .andWhere('expires_at', '>', new Date())
      .first();

    if (!storedToken) {
      // Token reuse detection - revoke all tokens for this user
      await knex('refresh_tokens')
        .where({ user_id: decoded.userId })
        .update({ revoked: true });
      
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired refresh token. Please login again.',
        type: 'TOKEN_REUSE_DETECTED'
      });
    }

    // Revoke the used token (Token Rotation)
    await knex('refresh_tokens')
      .where({ id: storedToken.id })
      .update({ revoked: true });

    // Generate new tokens
    const { accessToken, refreshToken: newRefreshToken } = await generateTokens(decoded.userId, decoded.role, req);
    
    res.json({
      success: true,
      accessToken,
      refreshToken: newRefreshToken
    });
  } catch (error) {
    console.error('Token refresh error:', error);
    res.status(401).json({
      success: false,
      message: 'Invalid refresh token. Please login again.'
    });
  }
};

const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (refreshToken) {
      const hashedToken = crypto.createHash('sha256').update(refreshToken).digest('hex');
      await knex('refresh_tokens')
        .where({ token: hashedToken })
        .update({ revoked: true });
    }
    res.json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Logout failed'
    });
  }
};

module.exports = {
  validateRegistration,
  preRegister,
  verifyAndRegister,
  login,
  refreshToken,
  logout
};
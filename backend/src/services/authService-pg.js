const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const db = require('../config/database');
const { generateDeviceFingerprint, getClientIP } = require('../utils/deviceFingerprint');

class AuthService {
  async registerUser(userData, req) {
    const { name, email, phone, password } = userData;
    
    // Hash password
    const passwordHash = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 12);
    
    // Generate device fingerprint
    const deviceFingerprint = generateDeviceFingerprint(req);
    const clientIP = getClientIP(req);
    
    const client = await db.connect();
    
    try {
      await client.query('BEGIN');
      
      // Insert user
      const userResult = await client.query(`
        INSERT INTO users (first_name, email, phone, password_hash)
        VALUES ($1, $2, $3, $4) RETURNING id
      `, [name, email.toLowerCase(), phone, passwordHash]);
      
      const userId = userResult.rows[0].id;
      
      // Log device
      await client.query(`
        INSERT INTO user_devices (user_id, device_fingerprint, device_info)
        VALUES ($1, $2, $3)
      `, [userId, deviceFingerprint, req.headers['user-agent'] || '']);
      
      // Generate verification code
      const verificationCode = crypto.randomInt(100000, 999999).toString();
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
      
      await client.query(`
        INSERT INTO email_verification_codes (user_id, code, expires_at)
        VALUES ($1, $2, $3)
      `, [userId, verificationCode, expiresAt]);
      
      // Log security event
      await client.query(`
        INSERT INTO user_security_logs (user_id, event_type, ip_address, user_agent, device_fingerprint)
        VALUES ($1, $2, $3, $4, $5)
      `, [userId, 'registration', clientIP, req.headers['user-agent'] || '', deviceFingerprint]);
      
      await client.query('COMMIT');
      
      return {
        userId,
        verificationCode,
        email: email.toLowerCase()
      };
      
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
  
  async verifyEmail(userId, code) {
    const client = await db.connect();
    
    try {
      await client.query('BEGIN');
      
      // Get verification record
      const result = await client.query(`
        SELECT code, expires_at, is_used 
        FROM email_verification_codes 
        WHERE user_id = $1 AND is_used = false
        ORDER BY created_at DESC LIMIT 1
      `, [userId]);
      
      if (result.rows.length === 0) {
        throw new Error('No verification code found');
      }
      
      const record = result.rows[0];
      
      if (record.is_used) {
        throw new Error('Verification code already used');
      }
      
      if (new Date() > new Date(record.expires_at)) {
        throw new Error('Verification code expired');
      }
      
      if (record.code !== code) {
        throw new Error('Invalid verification code');
      }
      
      // Mark code as used and activate user
      await client.query(`
        UPDATE email_verification_codes 
        SET is_used = true 
        WHERE user_id = $1 AND is_used = false
      `, [userId]);
      
      await client.query(`
        UPDATE users 
        SET is_verified = true 
        WHERE id = $1
      `, [userId]);
      
      await client.query('COMMIT');
      return true;
      
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
  
  async loginUser(email, password, req) {
    const deviceFingerprint = generateDeviceFingerprint(req);
    const clientIP = getClientIP(req);
    
    // Get user
    const result = await db.query(`
      SELECT id, first_name, last_name, password_hash, is_verified, is_active 
      FROM users 
      WHERE email = $1
    `, [email.toLowerCase()]);
    
    if (result.rows.length === 0) {
      await this.logSecurityEvent(null, 'failed_login', clientIP, req.headers['user-agent'], deviceFingerprint);
      throw new Error('Invalid credentials');
    }
    
    const user = result.rows[0];
    
    if (!user.is_active) {
      throw new Error('Account is disabled');
    }
    
    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    
    if (!isValidPassword) {
      await this.logSecurityEvent(user.id, 'failed_login', clientIP, req.headers['user-agent'], deviceFingerprint);
      throw new Error('Invalid credentials');
    }
    
    if (!user.is_verified) {
      throw new Error('Email not verified');
    }
    
    // Generate tokens
    const accessToken = this.generateAccessToken(user);
    const refreshToken = await this.generateRefreshToken(user.id, deviceFingerprint);
    
    // Update device
    await db.query(`
      INSERT INTO user_devices (user_id, device_fingerprint, device_info, last_used_at)
      VALUES ($1, $2, $3, CURRENT_TIMESTAMP)
      ON CONFLICT (user_id, device_fingerprint) 
      DO UPDATE SET device_info = $3, last_used_at = CURRENT_TIMESTAMP
    `, [user.id, deviceFingerprint, req.headers['user-agent'] || '']);
    
    // Log successful login
    await this.logSecurityEvent(user.id, 'login', clientIP, req.headers['user-agent'], deviceFingerprint);
    
    return {
      user: {
        id: user.id,
        name: `${user.first_name} ${user.last_name || ''}`.trim(),
        emailVerified: user.is_verified,
        status: user.is_active ? 'active' : 'inactive'
      },
      accessToken,
      refreshToken
    };
  }
  
  generateAccessToken(user) {
    return jwt.sign(
      { 
        userId: user.id, 
        name: `${user.first_name} ${user.last_name || ''}`.trim(),
        status: user.is_active ? 'active' : 'inactive'
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
    );
  }
  
  async generateRefreshToken(userId, deviceFingerprint) {
    const token = crypto.randomBytes(64).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    
    // Revoke old tokens for this device
    await db.query(`
      UPDATE user_refresh_tokens 
      SET is_revoked = true 
      WHERE user_id = $1 AND device_fingerprint = $2
    `, [userId, deviceFingerprint]);
    
    // Insert new token
    await db.query(`
      INSERT INTO user_refresh_tokens (user_id, token_hash, device_fingerprint, expires_at)
      VALUES ($1, $2, $3, $4)
    `, [userId, tokenHash, deviceFingerprint, expiresAt]);
    
    return token;
  }
  
  async logSecurityEvent(userId, eventType, ipAddress, userAgent, deviceFingerprint) {
    await db.query(`
      INSERT INTO user_security_logs (user_id, event_type, ip_address, user_agent, device_fingerprint)
      VALUES ($1, $2, $3, $4, $5)
    `, [userId, eventType, ipAddress, userAgent, deviceFingerprint]);
  }
}

module.exports = new AuthService();
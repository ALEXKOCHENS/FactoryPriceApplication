const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const db = require('../config/database');
const { encrypt, decrypt, hashForIndex } = require('../utils/encryption');
const { generateDeviceFingerprint, getClientIP } = require('../utils/deviceFingerprint');

class AuthService {
  async registerUser(userData, req) {
    if (!db.isConnected()) {
      throw new Error('Database not available');
    }
    
    const { name, email, phone, password } = userData;
    
    // Hash password
    const passwordHash = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 12);
    
    // Encrypt sensitive data
    const emailEncrypted = encrypt(email.toLowerCase());
    const phoneEncrypted = phone ? encrypt(phone) : null;
    
    // Create hashes for indexing
    const emailHash = hashForIndex(email);
    const phoneHash = phone ? hashForIndex(phone) : null;
    
    // Generate device fingerprint
    const deviceFingerprint = generateDeviceFingerprint(req);
    const clientIP = getClientIP(req);
    
    const client = await db.connect();
    
    try {
      await client.query('BEGIN');
      
      // Insert user
      const userResult = await client.query(`
        INSERT INTO users (name, email_encrypted, email_hash, phone_encrypted, phone_hash, password_hash)
        VALUES ($1, $2, $3, $4, $5, $6) RETURNING id
      `, [
        name,
        JSON.stringify(emailEncrypted),
        emailHash,
        phoneEncrypted ? JSON.stringify(phoneEncrypted) : null,
        phoneHash,
        passwordHash
      ]);
      
      const userId = userResult.rows[0].id;
      
      // Log device
      await client.query(`
        INSERT INTO user_devices (user_id, device_fingerprint, ip_address, user_agent)
        VALUES ($1, $2, $3, $4)
      `, [userId, deviceFingerprint, clientIP, req.headers['user-agent'] || '']);
      
      // Generate verification code
      const verificationCode = crypto.randomInt(100000, 999999).toString();
      const codeHash = await bcrypt.hash(verificationCode, 10);
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
      
      await client.query(`
        INSERT INTO email_verification_codes (user_id, code_hash, expires_at)
        VALUES ($1, $2, $3)
      `, [userId, codeHash, expiresAt]);
      
      // Log security event
      await this.logSecurityEvent(userId, 'registration', clientIP, req.headers['user-agent'], deviceFingerprint, client);
      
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
    if (!db.isConnected()) {
      throw new Error('Database not available');
    }
    
    const client = await db.connect();
    
    try {
      await client.query('BEGIN');
      
      // Get verification record
      const result = await client.query(`
        SELECT code_hash, expires_at, attempts, is_used 
        FROM email_verification_codes 
        WHERE user_id = $1 AND is_used = FALSE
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
      
      if (record.attempts >= 3) {
        throw new Error('Too many verification attempts');
      }
      
      // Verify code
      const isValid = await bcrypt.compare(code, record.code_hash);
      
      if (!isValid) {
        // Increment attempts
        await client.query(`
          UPDATE email_verification_codes 
          SET attempts = attempts + 1 
          WHERE user_id = $1 AND is_used = FALSE
        `, [userId]);
        
        await client.query('COMMIT');
        throw new Error('Invalid verification code');
      }
      
      // Mark code as used and activate user
      await client.query(`
        UPDATE email_verification_codes 
        SET is_used = TRUE 
        WHERE user_id = $1 AND is_used = FALSE
      `, [userId]);
      
      await client.query(`
        UPDATE users 
        SET email_verified = TRUE, status = 'active' 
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
    if (!db.isConnected()) {
      throw new Error('Database not available');
    }
    
    const emailHash = hashForIndex(email);
    const deviceFingerprint = generateDeviceFingerprint(req);
    const clientIP = getClientIP(req);
    
    // Get user
    const result = await db.query(`
      SELECT id, name, password_hash, email_verified, status 
      FROM users 
      WHERE email_hash = $1
    `, [emailHash]);
    
    if (result.rows.length === 0) {
      await this.logSecurityEvent(null, 'failed_login', clientIP, req.headers['user-agent'], deviceFingerprint);
      throw new Error('Invalid credentials');
    }
    
    const user = result.rows[0];
    
    if (user.status === 'locked') {
      throw new Error('Account is locked');
    }
    
    if (user.status === 'disabled') {
      throw new Error('Account is disabled');
    }
    
    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    
    if (!isValidPassword) {
      await this.logSecurityEvent(user.id, 'failed_login', clientIP, req.headers['user-agent'], deviceFingerprint);
      throw new Error('Invalid credentials');
    }
    
    if (!user.email_verified) {
      throw new Error('Email not verified');
    }
    
    // Generate tokens
    const accessToken = this.generateAccessToken(user);
    const refreshToken = await this.generateRefreshToken(user.id, deviceFingerprint);
    
    // Update device (PostgreSQL UPSERT)
    await db.query(`
      INSERT INTO user_devices (user_id, device_fingerprint, ip_address, user_agent, last_login)
      VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
      ON CONFLICT (user_id, device_fingerprint) 
      DO UPDATE SET 
        ip_address = EXCLUDED.ip_address,
        user_agent = EXCLUDED.user_agent,
        last_login = CURRENT_TIMESTAMP
    `, [user.id, deviceFingerprint, clientIP, req.headers['user-agent'] || '']);
    
    // Log successful login
    await this.logSecurityEvent(user.id, 'login', clientIP, req.headers['user-agent'], deviceFingerprint);
    
    return {
      user: {
        id: user.id,
        name: user.name,
        emailVerified: user.email_verified,
        status: user.status
      },
      accessToken,
      refreshToken
    };
  }
  
  generateAccessToken(user) {
    return jwt.sign(
      { 
        userId: user.id, 
        name: user.name,
        status: user.status
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
    );
  }
  
  async generateRefreshToken(userId, deviceFingerprint) {
    const token = crypto.randomBytes(64).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
    
    // Revoke old tokens for this device
    await db.query(`
      UPDATE user_refresh_tokens 
      SET is_revoked = TRUE 
      WHERE user_id = $1 AND device_fingerprint = $2
    `, [userId, deviceFingerprint]);
    
    // Insert new token
    await db.query(`
      INSERT INTO user_refresh_tokens (user_id, token_hash, device_fingerprint, expires_at)
      VALUES ($1, $2, $3, $4)
    `, [userId, tokenHash, deviceFingerprint, expiresAt]);
    
    return token;
  }
  
  async resendVerificationCode(userId) {
    const client = await db.connect();
    
    try {
      await client.query('BEGIN');
      
      // Check if user exists and is not verified
      const result = await client.query(`
        SELECT id, email_verified FROM users WHERE id = $1
      `, [userId]);
      
      if (result.rows.length === 0) {
        throw new Error('User not found');
      }
      
      if (result.rows[0].email_verified) {
        throw new Error('Email already verified');
      }
      
      // Invalidate old codes
      await client.query(`
        UPDATE email_verification_codes 
        SET is_used = TRUE 
        WHERE user_id = $1 AND is_used = FALSE
      `, [userId]);
      
      // Generate new verification code
      const verificationCode = crypto.randomInt(100000, 999999).toString();
      const codeHash = await bcrypt.hash(verificationCode, 10);
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
      
      await client.query(`
        INSERT INTO email_verification_codes (user_id, code_hash, expires_at)
        VALUES ($1, $2, $3)
      `, [userId, codeHash, expiresAt]);
      
      await client.query('COMMIT');
      
      return { verificationCode };
      
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
  
  async logSecurityEvent(userId, eventType, ipAddress, userAgent, deviceFingerprint, client = null) {
    const db_conn = client || db;
    
    await db_conn.query(`
      INSERT INTO user_security_logs (user_id, event_type, ip_address, user_agent, device_fingerprint)
      VALUES ($1, $2, $3, $4, $5)
    `, [userId, eventType, ipAddress, userAgent, deviceFingerprint]);
  }
}

module.exports = new AuthService();
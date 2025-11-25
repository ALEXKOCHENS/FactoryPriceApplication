const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const db = require('../config/database');
const { encrypt, decrypt, hashForIndex } = require('../utils/encryption');
const { generateDeviceFingerprint, getClientIP } = require('../utils/deviceFingerprint');

class AuthServiceSQLite {
  async registerUser(userData, req) {
    const { name, email, phone, password } = userData;
    
    // Hash password
    const passwordHash = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 12);
    
    // Encrypt sensitive data
    const emailEncrypted = encrypt(email.toLowerCase());
    const phoneEncrypted = phone ? encrypt(phone) : null;
    
    // Generate device fingerprint
    const deviceFingerprint = generateDeviceFingerprint(req);
    const clientIP = getClientIP(req);
    
    return new Promise((resolve, reject) => {
      db.serialize(() => {
        db.run('BEGIN TRANSACTION');
        
        // Insert user
        db.run(`
          INSERT INTO users (first_name, email, phone, password_hash)
          VALUES (?, ?, ?, ?)
        `, [name, email.toLowerCase(), phone, passwordHash], function(err) {
          if (err) {
            db.run('ROLLBACK');
            return reject(err);
          }
          
          const userId = this.lastID;
          
          // Log device
          db.run(`
            INSERT INTO user_devices (user_id, device_fingerprint, device_info, last_used_at)
            VALUES (?, ?, ?, CURRENT_TIMESTAMP)
          `, [userId, deviceFingerprint, req.headers['user-agent'] || ''], (err) => {
            if (err) {
              db.run('ROLLBACK');
              return reject(err);
            }
            
            // Generate verification code
            const verificationCode = crypto.randomInt(100000, 999999).toString();
            const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
            
            db.run(`
              INSERT INTO email_verification_codes (user_id, code, expires_at)
              VALUES (?, ?, ?)
            `, [userId, verificationCode, expiresAt], (err) => {
              if (err) {
                db.run('ROLLBACK');
                return reject(err);
              }
              
              // Log security event
              db.run(`
                INSERT INTO user_security_logs (user_id, event_type, ip_address, user_agent, device_fingerprint)
                VALUES (?, ?, ?, ?, ?)
              `, [userId, 'registration', clientIP, req.headers['user-agent'] || '', deviceFingerprint], (err) => {
                if (err) {
                  db.run('ROLLBACK');
                  return reject(err);
                }
                
                db.run('COMMIT');
                resolve({
                  userId,
                  verificationCode,
                  email: email.toLowerCase()
                });
              });
            });
          });
        });
      });
    });
  }
  
  async verifyEmail(userId, code) {
    return new Promise((resolve, reject) => {
      db.get(`
        SELECT code, expires_at, is_used 
        FROM email_verification_codes 
        WHERE user_id = ? AND is_used = 0
        ORDER BY created_at DESC LIMIT 1
      `, [userId], (err, row) => {
        if (err) return reject(err);
        
        if (!row) {
          return reject(new Error('No verification code found'));
        }
        
        if (row.is_used) {
          return reject(new Error('Verification code already used'));
        }
        
        if (new Date() > new Date(row.expires_at)) {
          return reject(new Error('Verification code expired'));
        }
        
        if (row.code !== code) {
          return reject(new Error('Invalid verification code'));
        }
        
        db.serialize(() => {
          db.run('BEGIN TRANSACTION');
          
          // Mark code as used
          db.run(`
            UPDATE email_verification_codes 
            SET is_used = 1 
            WHERE user_id = ? AND is_used = 0
          `, [userId], (err) => {
            if (err) {
              db.run('ROLLBACK');
              return reject(err);
            }
            
            // Activate user
            db.run(`
              UPDATE users 
              SET is_verified = 1 
              WHERE id = ?
            `, [userId], (err) => {
              if (err) {
                db.run('ROLLBACK');
                return reject(err);
              }
              
              db.run('COMMIT');
              resolve(true);
            });
          });
        });
      });
    });
  }
  
  async loginUser(email, password, req) {
    const deviceFingerprint = generateDeviceFingerprint(req);
    const clientIP = getClientIP(req);
    
    return new Promise((resolve, reject) => {
      // Get user
      db.get(`
        SELECT id, first_name, last_name, password_hash, is_verified, is_active 
        FROM users 
        WHERE email = ?
      `, [email.toLowerCase()], async (err, user) => {
        if (err) return reject(err);
        
        if (!user) {
          await this.logSecurityEvent(null, 'failed_login', clientIP, req.headers['user-agent'], deviceFingerprint);
          return reject(new Error('Invalid credentials'));
        }
        
        if (!user.is_active) {
          return reject(new Error('Account is disabled'));
        }
        
        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password_hash);
        
        if (!isValidPassword) {
          await this.logSecurityEvent(user.id, 'failed_login', clientIP, req.headers['user-agent'], deviceFingerprint);
          return reject(new Error('Invalid credentials'));
        }
        
        if (!user.is_verified) {
          return reject(new Error('Email not verified'));
        }
        
        // Generate tokens
        const accessToken = this.generateAccessToken(user);
        const refreshToken = await this.generateRefreshToken(user.id, deviceFingerprint);
        
        // Update device
        db.run(`
          INSERT OR REPLACE INTO user_devices (user_id, device_fingerprint, device_info, last_used_at)
          VALUES (?, ?, ?, CURRENT_TIMESTAMP)
        `, [user.id, deviceFingerprint, req.headers['user-agent'] || '']);
        
        // Log successful login
        await this.logSecurityEvent(user.id, 'login', clientIP, req.headers['user-agent'], deviceFingerprint);
        
        resolve({
          user: {
            id: user.id,
            name: `${user.first_name} ${user.last_name}`.trim(),
            emailVerified: user.is_verified,
            status: user.is_active ? 'active' : 'inactive'
          },
          accessToken,
          refreshToken
        });
      });
    });
  }
  
  generateAccessToken(user) {
    return jwt.sign(
      { 
        userId: user.id, 
        name: `${user.first_name} ${user.last_name}`.trim(),
        status: user.is_active ? 'active' : 'inactive'
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
    );
  }
  
  async generateRefreshToken(userId, deviceFingerprint) {
    const token = crypto.randomBytes(64).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    
    return new Promise((resolve, reject) => {
      db.serialize(() => {
        // Revoke old tokens for this device
        db.run(`
          UPDATE user_refresh_tokens 
          SET is_revoked = 1 
          WHERE user_id = ? AND device_fingerprint = ?
        `, [userId, deviceFingerprint]);
        
        // Insert new token
        db.run(`
          INSERT INTO user_refresh_tokens (user_id, token_hash, device_fingerprint, expires_at)
          VALUES (?, ?, ?, ?)
        `, [userId, tokenHash, deviceFingerprint, expiresAt], function(err) {
          if (err) return reject(err);
          resolve(token);
        });
      });
    });
  }
  
  async resendVerificationCode(userId) {
    return new Promise((resolve, reject) => {
      db.serialize(() => {
        db.run('BEGIN TRANSACTION');
        
        // Check if user exists and is not verified
        db.get(`
          SELECT id, is_verified FROM users WHERE id = ?
        `, [userId], (err, user) => {
          if (err) {
            db.run('ROLLBACK');
            return reject(err);
          }
          
          if (!user) {
            db.run('ROLLBACK');
            return reject(new Error('User not found'));
          }
          
          if (user.is_verified) {
            db.run('ROLLBACK');
            return reject(new Error('Email already verified'));
          }
          
          // Invalidate old codes
          db.run(`
            UPDATE email_verification_codes 
            SET is_used = 1 
            WHERE user_id = ? AND is_used = 0
          `, [userId], (err) => {
            if (err) {
              db.run('ROLLBACK');
              return reject(err);
            }
            
            // Generate new verification code
            const verificationCode = crypto.randomInt(100000, 999999).toString();
            const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
            
            db.run(`
              INSERT INTO email_verification_codes (user_id, code, expires_at)
              VALUES (?, ?, ?)
            `, [userId, verificationCode, expiresAt], (err) => {
              if (err) {
                db.run('ROLLBACK');
                return reject(err);
              }
              
              db.run('COMMIT');
              resolve({ verificationCode });
            });
          });
        });
      });
    });
  }
  
  async logSecurityEvent(userId, eventType, ipAddress, userAgent, deviceFingerprint) {
    return new Promise((resolve, reject) => {
      db.run(`
        INSERT INTO user_security_logs (user_id, event_type, ip_address, user_agent, device_fingerprint)
        VALUES (?, ?, ?, ?, ?)
      `, [userId, eventType, ipAddress, userAgent, deviceFingerprint], (err) => {
        if (err) return reject(err);
        resolve();
      });
    });
  }
}

module.exports = new AuthServiceSQLite();
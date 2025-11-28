const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const db = require("../config/database");
const { encrypt, decrypt, hashForIndex } = require("../utils/encryption");
const {
  generateDeviceFingerprint,
  getClientIP,
} = require("../utils/deviceFingerprint");
const emailService = require("../../services/emailService");

class AuthService {
  // Step 1-3: Pre-registration - validate and create temporary token
  async preRegisterUser(userData, req) {
    if (!db.isConnected()) {
      throw new Error("Database not available");
    }

    const { name, email, phone, password } = userData;

    // Hash password for temporary storage
    const passwordHash = await bcrypt.hash(
      password,
      parseInt(process.env.BCRYPT_ROUNDS) || 12
    );

    // Check if email already exists
    const emailHash = hashForIndex(email);
    const existingUser = await db.query(
      `
      SELECT id FROM users WHERE email_hash = $1
    `,
      [emailHash]
    );

    if (existingUser.rows.length > 0) {
      throw new Error("Email already exists");
    }

    // Generate temporary registration token (15-30 minutes)
    const tempToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto
      .createHash("sha256")
      .update(tempToken)
      .digest("hex");
    const expiresAt = new Date(Date.now() + 20 * 60 * 1000); // 20 minutes

    // Generate OTP
    const verificationCode = crypto.randomInt(100000, 999999).toString();
    const codeHash = await bcrypt.hash(verificationCode, 10);

    // Store temporary registration data
    const client = await db.connect();

    try {
      await client.query("BEGIN");

      // Insert temporary registration
      const tempResult = await client.query(
        `
        INSERT INTO temp_registrations (
          name, email, phone, password_hash, temp_token_hash, otp_hash,
          expires_at, ip_address, user_agent, device_fingerprint
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING id
      `,
        [
          name.trim(),
          email.toLowerCase().trim(),
          phone?.trim(),
          passwordHash,
          tokenHash,
          codeHash,
          expiresAt,
          getClientIP(req),
          req.headers["user-agent"] || "",
          generateDeviceFingerprint(req),
        ]
      );

      await client.query("COMMIT");

      // Send OTP email
      try {
        await emailService.sendUserOTPEmail({
          email: email.toLowerCase(),
          first_name: name.split(" ")[0],
          last_name: name.split(" ").slice(1).join(" "),
          verificationCode: verificationCode,
        });
        console.log(`OTP email sent to ${email}`);
      } catch (emailError) {
        console.error("Failed to send OTP email:", emailError.message);
        // Don't fail registration if email fails, but log it
      }

      return {
        tempToken,
        verificationCode,
        email: email.toLowerCase(),
        expiresAt,
      };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  // Step 5-6: Complete registration after OTP verification
  async completeRegistration(tempToken, otpCode, req) {
    if (!db.isConnected()) {
      throw new Error("Database not available");
    }

    const tokenHash = crypto
      .createHash("sha256")
      .update(tempToken)
      .digest("hex");
    const client = await db.connect();

    try {
      await client.query("BEGIN");

      // Get temporary registration
      const tempResult = await client.query(
        `
        SELECT * FROM temp_registrations
        WHERE temp_token_hash = $1 AND expires_at > CURRENT_TIMESTAMP
      `,
        [tokenHash]
      );

      if (tempResult.rows.length === 0) {
        throw new Error("Registration session expired or invalid");
      }

      const tempReg = tempResult.rows[0];

      // Verify OTP
      const isValidOTP = await bcrypt.compare(otpCode, tempReg.otp_hash);
      if (!isValidOTP) {
        throw new Error("Invalid verification code");
      }

      // Check if email still available
      const emailHash = hashForIndex(tempReg.email);
      const existingUser = await client.query(
        `
        SELECT id FROM users WHERE email_hash = $1
      `,
        [emailHash]
      );

      if (existingUser.rows.length > 0) {
        throw new Error("Email already registered");
      }

      // Encrypt sensitive data
      const emailEncrypted = encrypt(tempReg.email);
      const phoneEncrypted = tempReg.phone ? encrypt(tempReg.phone) : null;
      const phoneHash = tempReg.phone ? hashForIndex(tempReg.phone) : null;

      // Create user
      const userResult = await client.query(
        `
        INSERT INTO users (
          name, email_encrypted, email_hash, phone_encrypted, phone_hash,
          password_hash, email_verified, status
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING id
      `,
        [
          tempReg.name,
          JSON.stringify(emailEncrypted),
          emailHash,
          phoneEncrypted ? JSON.stringify(phoneEncrypted) : null,
          phoneHash,
          tempReg.password_hash,
          true,
          "active",
        ]
      );

      const userId = userResult.rows[0].id;

      // Log device
      await client.query(
        `
        INSERT INTO user_devices (user_id, device_fingerprint, ip_address, user_agent, last_login)
        VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
      `,
        [
          userId,
          tempReg.device_fingerprint,
          tempReg.ip_address,
          tempReg.user_agent,
        ]
      );

      // Clean up temporary registration
      await client.query(
        `
        DELETE FROM temp_registrations WHERE id = $1
      `,
        [tempReg.id]
      );

      // Log security event
      await this.logSecurityEvent(
        userId,
        "registration_completed",
        tempReg.ip_address,
        tempReg.user_agent,
        tempReg.device_fingerprint,
        client
      );

      // Generate login tokens
      const accessToken = this.generateAccessToken({
        id: userId,
        name: tempReg.name,
        status: "active",
      });
      const refreshToken = await this.generateRefreshToken(
        userId,
        tempReg.device_fingerprint
      );

      await client.query("COMMIT");

      // Send welcome email after successful registration
      try {
        await emailService.sendUserWelcomeEmail({
          email: tempReg.email,
          first_name: tempReg.name.split(" ")[0],
          last_name: tempReg.name.split(" ").slice(1).join(" "),
        });
        console.log(`Welcome email sent to ${tempReg.email}`);
      } catch (emailError) {
        console.error("Failed to send welcome email:", emailError.message);
        // Don't fail registration if email fails, but log it
      }

      return {
        user: {
          id: userId,
          name: tempReg.name,
          emailVerified: true,
          status: "active",
        },
        accessToken,
        refreshToken,
      };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  // Legacy method - kept for compatibility but should not be used
  async registerUser(userData, req) {
    if (!db.isConnected()) {
      throw new Error("Database not available");
    }

    const { name, email, phone, password } = userData;

    // Hash password
    const passwordHash = await bcrypt.hash(
      password,
      parseInt(process.env.BCRYPT_ROUNDS) || 12
    );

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
      await client.query("BEGIN");

      // Insert user
      const userResult = await client.query(
        `
        INSERT INTO users (name, email_encrypted, email_hash, phone_encrypted, phone_hash, password_hash)
        VALUES ($1, $2, $3, $4, $5, $6) RETURNING id
      `,
        [
          name,
          JSON.stringify(emailEncrypted),
          emailHash,
          phoneEncrypted ? JSON.stringify(phoneEncrypted) : null,
          phoneHash,
          passwordHash,
        ]
      );

      const userId = userResult.rows[0].id;

      // Log device
      await client.query(
        `
        INSERT INTO user_devices (user_id, device_fingerprint, ip_address, user_agent)
        VALUES ($1, $2, $3, $4)
      `,
        [userId, deviceFingerprint, clientIP, req.headers["user-agent"] || ""]
      );

      // Generate verification code
      const verificationCode = crypto.randomInt(100000, 999999).toString();
      const codeHash = await bcrypt.hash(verificationCode, 10);
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

      await client.query(
        `
        INSERT INTO email_verification_codes (user_id, code_hash, expires_at)
        VALUES ($1, $2, $3)
      `,
        [userId, codeHash, expiresAt]
      );

      // Log security event
      await this.logSecurityEvent(
        userId,
        "registration",
        clientIP,
        req.headers["user-agent"],
        deviceFingerprint,
        client
      );

      await client.query("COMMIT");

      return {
        userId,
        verificationCode,
        email: email.toLowerCase(),
      };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async verifyEmail(userId, code) {
    if (!db.isConnected()) {
      throw new Error("Database not available");
    }

    const client = await db.connect();

    try {
      await client.query("BEGIN");

      // Get verification record
      const result = await client.query(
        `
        SELECT code_hash, expires_at, attempts, is_used 
        FROM email_verification_codes 
        WHERE user_id = $1 AND is_used = FALSE
        ORDER BY created_at DESC LIMIT 1
      `,
        [userId]
      );

      if (result.rows.length === 0) {
        throw new Error("No verification code found");
      }

      const record = result.rows[0];

      if (record.is_used) {
        throw new Error("Verification code already used");
      }

      if (new Date() > new Date(record.expires_at)) {
        throw new Error("Verification code expired");
      }

      if (record.attempts >= 3) {
        throw new Error("Too many verification attempts");
      }

      // Verify code
      const isValid = await bcrypt.compare(code, record.code_hash);

      if (!isValid) {
        // Increment attempts
        await client.query(
          `
          UPDATE email_verification_codes 
          SET attempts = attempts + 1 
          WHERE user_id = $1 AND is_used = FALSE
        `,
          [userId]
        );

        await client.query("COMMIT");
        throw new Error("Invalid verification code");
      }

      // Mark code as used and activate user
      await client.query(
        `
        UPDATE email_verification_codes 
        SET is_used = TRUE 
        WHERE user_id = $1 AND is_used = FALSE
      `,
        [userId]
      );

      await client.query(
        `
        UPDATE users 
        SET email_verified = TRUE, status = 'active' 
        WHERE id = $1
      `,
        [userId]
      );

      await client.query("COMMIT");
      return true;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async loginUser(email, password, req) {
    if (!db.isConnected()) {
      throw new Error("Database not available");
    }

    const emailHash = hashForIndex(email);
    const deviceFingerprint = generateDeviceFingerprint(req);
    const clientIP = getClientIP(req);

    // Get user
    const result = await db.query(
      `
      SELECT id, name, password_hash, email_verified, status 
      FROM users 
      WHERE email_hash = $1
    `,
      [emailHash]
    );

    if (result.rows.length === 0) {
      await this.logSecurityEvent(
        null,
        "failed_login",
        clientIP,
        req.headers["user-agent"],
        deviceFingerprint
      );
      throw new Error("Invalid credentials");
    }

    const user = result.rows[0];

    if (user.status === "locked") {
      throw new Error("Account is locked");
    }

    if (user.status === "disabled") {
      throw new Error("Account is disabled");
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);

    if (!isValidPassword) {
      await this.logSecurityEvent(
        user.id,
        "failed_login",
        clientIP,
        req.headers["user-agent"],
        deviceFingerprint
      );
      throw new Error("Invalid credentials");
    }

    if (!user.email_verified) {
      throw new Error("Email not verified");
    }

    // Generate tokens
    const accessToken = this.generateAccessToken(user);
    const refreshToken = await this.generateRefreshToken(
      user.id,
      deviceFingerprint
    );

    // Update device (PostgreSQL UPSERT)
    await db.query(
      `
      INSERT INTO user_devices (user_id, device_fingerprint, ip_address, user_agent, last_login)
      VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
      ON CONFLICT (user_id, device_fingerprint) 
      DO UPDATE SET 
        ip_address = EXCLUDED.ip_address,
        user_agent = EXCLUDED.user_agent,
        last_login = CURRENT_TIMESTAMP
    `,
      [user.id, deviceFingerprint, clientIP, req.headers["user-agent"] || ""]
    );

    // Log successful login
    await this.logSecurityEvent(
      user.id,
      "login",
      clientIP,
      req.headers["user-agent"],
      deviceFingerprint
    );

    return {
      user: {
        id: user.id,
        name: user.name,
        emailVerified: user.email_verified,
        status: user.status,
      },
      accessToken,
      refreshToken,
    };
  }

  generateAccessToken(user) {
    return jwt.sign(
      {
        userId: user.id,
        name: user.name,
        status: user.status,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "15m" }
    );
  }

  async generateRefreshToken(userId, deviceFingerprint) {
    const token = crypto.randomBytes(64).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

    // Revoke old tokens for this device
    await db.query(
      `
      UPDATE user_refresh_tokens 
      SET is_revoked = TRUE 
      WHERE user_id = $1 AND device_fingerprint = $2
    `,
      [userId, deviceFingerprint]
    );

    // Insert new token
    await db.query(
      `
      INSERT INTO user_refresh_tokens (user_id, token_hash, device_fingerprint, expires_at)
      VALUES ($1, $2, $3, $4)
    `,
      [userId, tokenHash, deviceFingerprint, expiresAt]
    );

    return token;
  }

  async resendVerificationCode(userId) {
    const client = await db.connect();

    try {
      await client.query("BEGIN");

      // Check if user exists and is not verified
      const result = await client.query(
        `
        SELECT id, email_verified FROM users WHERE id = $1
      `,
        [userId]
      );

      if (result.rows.length === 0) {
        throw new Error("User not found");
      }

      if (result.rows[0].email_verified) {
        throw new Error("Email already verified");
      }

      // Invalidate old codes
      await client.query(
        `
        UPDATE email_verification_codes 
        SET is_used = TRUE 
        WHERE user_id = $1 AND is_used = FALSE
      `,
        [userId]
      );

      // Generate new verification code
      const verificationCode = crypto.randomInt(100000, 999999).toString();
      const codeHash = await bcrypt.hash(verificationCode, 10);
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

      await client.query(
        `
        INSERT INTO email_verification_codes (user_id, code_hash, expires_at)
        VALUES ($1, $2, $3)
      `,
        [userId, codeHash, expiresAt]
      );

      await client.query("COMMIT");

      return { verificationCode };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async logSecurityEvent(
    userId,
    eventType,
    ipAddress,
    userAgent,
    deviceFingerprint,
    client = null
  ) {
    const db_conn = client || db;

    await db_conn.query(
      `
      INSERT INTO user_security_logs (user_id, event_type, ip_address, user_agent, device_fingerprint)
      VALUES ($1, $2, $3, $4, $5)
    `,
      [userId, eventType, ipAddress, userAgent, deviceFingerprint]
    );
  }

  // Forgot password - initiate reset
  async initiatePasswordReset(email) {
    if (!db.isConnected()) {
      throw new Error("Database not available");
    }

    const emailHash = hashForIndex(email);
    const user = await db.query(
      `
      SELECT id, name FROM users WHERE email_hash = $1 AND email_verified = true
    `,
      [emailHash]
    );

    if (user.rows.length === 0) {
      // Don't throw error to prevent email enumeration
      return { resetCode: null };
    }

    // Generate reset code
    const resetCode = crypto.randomInt(100000, 999999).toString();
    const codeHash = await bcrypt.hash(resetCode, 10);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    // Store reset code in users table (you might want a separate table for this)
    await db.query(
      `
      UPDATE users
      SET password_reset_token = $1, password_reset_expires = $2
      WHERE id = $3
    `,
      [codeHash, expiresAt, user.rows[0].id]
    );

    return {
      resetCode,
      userId: user.rows[0].id,
    };
  }

  // Reset password with code
  async resetPassword(email, resetCode, newPassword) {
    if (!db.isConnected()) {
      throw new Error("Database not available");
    }

    const emailHash = hashForIndex(email);
    const user = await db.query(
      `
      SELECT id, password_reset_token, password_reset_expires
      FROM users
      WHERE email_hash = $1 AND email_verified = true
    `,
      [emailHash]
    );

    if (user.rows.length === 0) {
      throw new Error("Invalid reset request");
    }

    const userData = user.rows[0];

    if (!userData.password_reset_token || !userData.password_reset_expires) {
      throw new Error("No active reset request");
    }

    if (new Date() > new Date(userData.password_reset_expires)) {
      throw new Error("Reset code has expired");
    }

    // Verify reset code
    const isValidCode = await bcrypt.compare(
      resetCode,
      userData.password_reset_token
    );
    if (!isValidCode) {
      throw new Error("Invalid reset code");
    }

    // Hash new password
    const passwordHash = await bcrypt.hash(
      newPassword,
      parseInt(process.env.BCRYPT_ROUNDS) || 12
    );

    // Update password and clear reset token
    await db.query(
      `
      UPDATE users
      SET password_hash = $1,
          password_reset_token = NULL,
          password_reset_expires = NULL,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
    `,
      [passwordHash, userData.id]
    );

    // Invalidate all refresh tokens for security
    await db.query(
      `
      UPDATE user_refresh_tokens
      SET is_revoked = TRUE
      WHERE user_id = $1
    `,
      [userData.id]
    );

    return true;
  }
}

module.exports = new AuthService();

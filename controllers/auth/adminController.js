const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Client } = require("pg");

const dbClient = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});
dbClient.connect();

const generateAdminTokens = (userId, role) => {
  const accessToken = jwt.sign(
    { admin_id: userId, userId, role, isAdmin: true },
    process.env.JWT_ADMIN_SECRET || process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "15m" }
  );

  const refreshToken = jwt.sign(
    { admin_id: userId, userId, role, isAdmin: true },
    process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d" }
  );

  return { accessToken, refreshToken };
};

const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const clientIP = req.ip || req.connection.remoteAddress;

    // Rate limiting check
    const attempts = await checkLoginAttempts(email, clientIP);
    if (attempts >= 5) {
      return res.status(429).json({
        error: "Too many login attempts. Account locked for 15 minutes.",
        lockoutTime: 15 * 60 * 1000,
      });
    }

    // Find admin user
    const result = await dbClient.query(
      `
      SELECT *
      FROM admins
      WHERE email = $1
    `,
      [email]
    );

    if (result.rows.length === 0) {
      await logFailedAttempt(email, clientIP, "Invalid credentials");
      return res.status(401).json({ error: "Invalid admin credentials" });
    }

    const admin = result.rows[0];

    // Check admin status
    if (admin.status === "pending") {
      return res.status(401).json({
        error:
          "Please check your email and complete account setup before logging in.",
        requiresVerification: true,
      });
    }

    if (admin.status === "suspended" || admin.status === "deleted") {
      await logFailedAttempt(email, clientIP, "Account suspended");
      return res.status(401).json({ error: "Admin account is suspended" });
    }

    // Check if password is set
    if (!admin.password_hash) {
      return res.status(401).json({
        error: "Please complete password setup first",
        requiresPasswordSetup: true,
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, admin.password_hash);
    if (!isValidPassword) {
      await logFailedAttempt(email, clientIP, "Invalid password");
      return res.status(401).json({ error: "Invalid admin credentials" });
    }

    // Check MFA if enabled
    if (admin.mfa_enabled && admin.mfa_secret) {
      const { mfaCode } = req.body;
      if (!mfaCode) {
        return res.status(200).json({
          requiresMFA: true,
          message: "MFA code required",
        });
      }

      const speakeasy = require("speakeasy");
      const verified = speakeasy.totp.verify({
        secret: admin.mfa_secret,
        encoding: "base32",
        token: mfaCode,
        window: 2,
      });

      if (!verified) {
        await logFailedAttempt(email, clientIP, "Invalid MFA code");
        return res.status(401).json({ error: "Invalid MFA code" });
      }
    }

    // Update last login
    await dbClient.query(
      "UPDATE admins SET last_login = NOW() WHERE admin_id = $1",
      [admin.admin_id]
    );
    // await logAdminActivity(admin.admin_id, 'LOGIN', clientIP, 'Admin login successful');

    // Clear failed attempts
    await clearLoginAttempts(email, clientIP);

    const { accessToken, refreshToken } = generateAdminTokens(
      admin.admin_id,
      admin.role
    );

    // Determine redirect URL and session expiry
    const redirectUrl = getAdminDashboardUrl(admin.role);
    const sessionExpiry = admin.role === "super_admin" ? "10m" : "15m"; // SuperAdmin shorter session

    res.json({
      success: true,
      admin: {
        id: admin.admin_id,
        email: admin.email,
        firstName: admin.first_name,
        lastName: admin.last_name,
        role: admin.role,
        isFirstLogin: false,
        mfaEnabled: admin.mfa_enabled,
      },
      accessToken,
      refreshToken,
      redirectUrl,
      sessionExpiry,
      requiresTwoFA: admin.mfa_enabled,
    });
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({ error: "Admin login failed" });
  }
};

// Rate limiting functions
const checkLoginAttempts = async (email, ip) => {
  const result = await dbClient.query(
    `
    SELECT COUNT(*) as attempts 
    FROM login_attempts 
    WHERE (email = $1 OR ip_address = $2) 
    AND created_at > NOW() - INTERVAL '15 minutes'
  `,
    [email, ip]
  );
  return parseInt(result.rows[0].attempts);
};

const logFailedAttempt = async (email, ip, reason) => {
  await dbClient.query(
    `
    INSERT INTO login_attempts (email, ip_address, reason, created_at)
    VALUES ($1, $2, $3, NOW())
  `,
    [email, ip, reason]
  );
};

const clearLoginAttempts = async (email, ip) => {
  await dbClient.query(
    `
    DELETE FROM login_attempts 
    WHERE email = $1 OR ip_address = $2
  `,
    [email, ip]
  );
};

const logAdminActivity = async (adminId, action, ip, details) => {
  await dbClient.query(
    `
    INSERT INTO admin_activity_logs (admin_id, action, ip_address, details, created_at)
    VALUES ($1, $2, $3, $4, NOW())
  `,
    [adminId, action, ip, details]
  );
};

function getAdminDashboardUrl(role) {
  const dashboards = {
    SUPER_ADMIN: "/admin/superadmin.html",
    FINANCE_ADMIN: "/admin/financeadmin.html",
    PRODUCT_ADMIN: "/admin/productadmin.html",
    SUPPORT_ADMIN: "/admin/supportadmin.html",
  };
  return dashboards[role] || "/admin";
}

const adminRefreshToken = async (req, res) => {
  try {
    const { refreshToken: token } = req.body;

    if (!token) {
      return res.status(401).json({ error: "Refresh token required" });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET
    );

    if (!decoded.isAdmin) {
      return res.status(401).json({ error: "Invalid admin token" });
    }

    const { accessToken, refreshToken: newRefreshToken } = generateAdminTokens(
      decoded.userId,
      decoded.role
    );

    res.json({
      success: true,
      accessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    res.status(401).json({ error: "Invalid refresh token" });
  }
};

module.exports = { adminLogin, adminRefreshToken };

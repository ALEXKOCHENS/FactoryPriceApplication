const jwt = require("jsonwebtoken");
const config = require("../config/environment");

const generateAdminTokens = (admin) => {
  const payload = {
    adminId: admin.admin_id,
    email: admin.email,
    role: admin.role,
    type: "admin",
  };

  const accessToken = jwt.sign(payload, config.jwt.adminSecret, {
    expiresIn: config.jwt.expiresIn,
    issuer: "ecommerce-admin",
    audience: "admin",
  });

  const refreshToken = jwt.sign(
    { ...payload, isRefresh: true },
    config.jwt.adminSecret,
    {
      expiresIn: config.jwt.refreshExpiresIn,
      issuer: "ecommerce-admin",
      audience: "admin",
    }
  );

  return { accessToken, refreshToken };
};

const verifyAdminToken = (token) => {
  return jwt.verify(token, config.jwt.adminSecret, {
    issuer: "ecommerce-admin",
    audience: "admin",
  });
};

module.exports = {
  generateAdminTokens,
  verifyAdminToken,
};

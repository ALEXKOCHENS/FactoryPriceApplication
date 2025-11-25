const jwt = require('jsonwebtoken');
const { SECURITY_CONFIG } = require('./security');

const signToken = (payload, expiresIn = SECURITY_CONFIG.TOKEN.JWT_EXPIRY) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn,
    issuer: 'factoryprice-api',
    audience: 'factoryprice-client',
    algorithm: 'HS256'
  });
};

const signRefreshToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: SECURITY_CONFIG.TOKEN.REFRESH_TOKEN_EXPIRY,
    issuer: 'factoryprice-api',
    audience: 'factoryprice-client',
    algorithm: 'HS256'
  });
};

const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET, {
    issuer: 'factoryprice-api',
    audience: 'factoryprice-client',
    algorithms: ['HS256']
  });
};

const createTokenPair = (user) => {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    status: user.status
  };
  
  const accessToken = signToken(payload);
  const refreshToken = signRefreshToken({ id: user.id, role: user.role });
  
  return { accessToken, refreshToken };
};

module.exports = {
  signToken,
  signRefreshToken,
  verifyToken,
  createTokenPair
};
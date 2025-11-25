const crypto = require('crypto');

class CSRFProtection {
  constructor() {
    this.secret = process.env.CSRF_SECRET || crypto.randomBytes(32).toString('hex');
    this.tokenExpiry = 60 * 60 * 1000; // 1 hour
  }

  // Generate CSRF token
  generateToken(sessionId) {
    const timestamp = Date.now();
    const data = `${sessionId}:${timestamp}`;
    const hash = crypto.createHmac('sha256', this.secret).update(data).digest('hex');
    
    return Buffer.from(`${data}:${hash}`).toString('base64');
  }

  // Verify CSRF token
  verifyToken(token, sessionId) {
    try {
      const decoded = Buffer.from(token, 'base64').toString('utf8');
      const [session, timestamp, hash] = decoded.split(':');
      
      // Check if token is for this session
      if (session !== sessionId) {
        return false;
      }
      
      // Check if token is expired
      const tokenTime = parseInt(timestamp);
      if (Date.now() - tokenTime > this.tokenExpiry) {
        return false;
      }
      
      // Verify hash
      const expectedHash = crypto.createHmac('sha256', this.secret)
        .update(`${session}:${timestamp}`)
        .digest('hex');
      
      return hash === expectedHash;
    } catch (error) {
      return false;
    }
  }

  // Middleware to generate and set CSRF token
  setToken() {
    return (req, res, next) => {
      const sessionId = req.sessionID || req.ip || 'anonymous';
      const csrfToken = this.generateToken(sessionId);
      
      // Set token in cookie
      res.cookie('csrf-token', csrfToken, {
        httpOnly: false, // Allow JavaScript access for forms
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: this.tokenExpiry
      });
      
      // Also provide in response header for AJAX requests
      res.setHeader('X-CSRF-Token', csrfToken);
      
      req.csrfToken = csrfToken;
      next();
    };
  }

  // Middleware to verify CSRF token
  verifyToken() {
    return (req, res, next) => {
      // Skip CSRF for GET, HEAD, OPTIONS requests
      if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
        return next();
      }

      const sessionId = req.sessionID || req.ip || 'anonymous';
      
      // Get token from header or body
      const token = req.headers['x-csrf-token'] || 
                   req.body._csrf || 
                   req.query._csrf ||
                   req.cookies['csrf-token'];

      if (!token) {
        console.log('🚨 CSRF token missing from request');
        return res.status(403).json({
          success: false,
          message: 'CSRF token missing',
          type: 'CSRF_TOKEN_MISSING'
        });
      }

      if (!this.verifyToken(token, sessionId)) {
        console.log('🚨 Invalid CSRF token detected');
        return res.status(403).json({
          success: false,
          message: 'Invalid CSRF token',
          type: 'CSRF_TOKEN_INVALID'
        });
      }

      next();
    };
  }

  // Middleware for admin routes (stricter CSRF)
  adminCSRF() {
    return (req, res, next) => {
      // Admin routes always require CSRF token
      const sessionId = req.sessionID || req.ip || 'anonymous';
      const token = req.headers['x-csrf-token'] || req.body._csrf;

      if (!token) {
        console.log('🚨 Admin CSRF token missing');
        return res.status(403).json({
          success: false,
          message: 'Admin CSRF token required',
          type: 'ADMIN_CSRF_MISSING'
        });
      }

      if (!this.verifyToken(token, sessionId)) {
        console.log('🚨 Invalid admin CSRF token');
        return res.status(403).json({
          success: false,
          message: 'Invalid admin CSRF token',
          type: 'ADMIN_CSRF_INVALID'
        });
      }

      next();
    };
  }
}

module.exports = new CSRFProtection();
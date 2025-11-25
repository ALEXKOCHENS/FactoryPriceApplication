const db = require('../config/database');

function rateLimiter(action, maxAttempts = 5, windowMs = 15 * 60 * 1000) {
  return async (req, res, next) => {
    const identifier = req.ip || req.connection.remoteAddress;
    const now = new Date();
    const windowStart = new Date(now.getTime() - windowMs);
    
    try {
      // Clean old entries
      await db.execute(
        'DELETE FROM rate_limits WHERE action = ? AND window_start < ?',
        [action, windowStart]
      );
      
      // Get current attempts
      const [rows] = await db.execute(
        'SELECT attempts FROM rate_limits WHERE identifier = ? AND action = ? AND window_start >= ?',
        [identifier, action, windowStart]
      );
      
      if (rows.length > 0 && rows[0].attempts >= maxAttempts) {
        return res.status(429).json({
          success: false,
          message: 'Too many attempts. Please try again later.',
          retryAfter: Math.ceil(windowMs / 1000)
        });
      }
      
      // Update or insert rate limit record
      await db.execute(`
        INSERT INTO rate_limits (identifier, action, attempts, window_start) 
        VALUES (?, ?, 1, ?) 
        ON DUPLICATE KEY UPDATE 
        attempts = attempts + 1, 
        updated_at = CURRENT_TIMESTAMP
      `, [identifier, action, now]);
      
      next();
    } catch (error) {
      console.error('Rate limiter error:', error);
      next(); // Continue on error to avoid blocking legitimate users
    }
  };
}

module.exports = rateLimiter;
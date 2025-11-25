const db = require('../config/database');

class AdvancedRateLimit {
  constructor() {
    this.limits = {
      'auth-login': { max: 10, window: 60 * 1000 }, // 10 attempts per minute
      'auth-register': { max: 5, window: 15 * 60 * 1000 }, // 5 attempts per 15 minutes
      'auth-verify': { max: 5, window: 15 * 60 * 1000 }, // 5 attempts per 15 minutes
      'admin': { max: 100, window: 60 * 1000 }, // 100 requests per minute
      'public': { max: 500, window: 60 * 1000 }, // 500 requests per minute
      'api': { max: 200, window: 60 * 1000 } // 200 API calls per minute
    };
  }

  createLimiter(type) {
    const config = this.limits[type];
    if (!config) {
      throw new Error(`Rate limit type '${type}' not found`);
    }

    return async (req, res, next) => {
      const identifier = this.getIdentifier(req);
      const key = `${type}:${identifier}`;
      const now = Date.now();
      const windowStart = now - config.window;

      try {
        // Clean old entries
        await db.query(
          'DELETE FROM rate_limits WHERE action = $1 AND window_start < $2',
          [key, new Date(windowStart)]
        );

        // Get current attempts in window
        const result = await db.query(
          'SELECT attempts FROM rate_limits WHERE identifier = $1 AND action = $2 AND window_start >= $3',
          [identifier, key, new Date(windowStart)]
        );

        const currentAttempts = result.rows.length > 0 ? result.rows[0].attempts : 0;

        if (currentAttempts >= config.max) {
          const resetTime = Math.ceil(config.window / 1000);
          
          // Log security event
          console.log(`🚨 Rate limit exceeded - IP: ${identifier}, Type: ${type}, Attempts: ${currentAttempts}`);
          
          return res.status(429).json({
            success: false,
            message: 'Too many requests. Please try again later.',
            retryAfter: resetTime,
            type: 'RATE_LIMIT_EXCEEDED'
          });
        }

        // Update or insert rate limit record (PostgreSQL UPSERT)
        await db.query(`
          INSERT INTO rate_limits (identifier, action, attempts, window_start) 
          VALUES ($1, $2, 1, $3) 
          ON CONFLICT (identifier, action) 
          DO UPDATE SET 
            attempts = rate_limits.attempts + 1, 
            updated_at = CURRENT_TIMESTAMP
        `, [identifier, key, new Date(now)]);

        // Add rate limit headers
        res.setHeader('X-RateLimit-Limit', config.max);
        res.setHeader('X-RateLimit-Remaining', Math.max(0, config.max - currentAttempts - 1));
        res.setHeader('X-RateLimit-Reset', Math.ceil((now + config.window) / 1000));

        next();
      } catch (error) {
        console.error('Rate limiter error:', error);
        // Continue on error to avoid blocking legitimate users
        next();
      }
    };
  }

  getIdentifier(req) {
    // Use multiple identifiers for better tracking
    const ip = req.ip || req.connection.remoteAddress || 'unknown';
    const userAgent = req.headers['user-agent'] || 'unknown';
    const userId = req.user?.id || 'anonymous';
    
    // Create composite identifier
    return `${ip}:${userId}`;
  }

  // Brute force protection for specific IPs
  async blockIP(ip, duration = 15 * 60 * 1000) {
    const blockUntil = new Date(Date.now() + duration);
    
    await db.query(`
      INSERT INTO rate_limits (identifier, action, attempts, window_start, created_at) 
      VALUES ($1, 'IP_BLOCKED', 999999, $2, $3)
    `, [ip, blockUntil, new Date()]);
    
    console.log(`🚨 IP BLOCKED: ${ip} until ${blockUntil}`);
  }

  // Check if IP is blocked
  async isBlocked(ip) {
    const result = await db.query(
      'SELECT window_start FROM rate_limits WHERE identifier = $1 AND action = $2 AND window_start > $3',
      [ip, 'IP_BLOCKED', new Date()]
    );
    
    return result.rows.length > 0;
  }
}

module.exports = new AdvancedRateLimit();
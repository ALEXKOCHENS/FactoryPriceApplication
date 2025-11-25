const crypto = require('crypto');

class InputSanitizer {
  constructor() {
    // XSS patterns to detect and remove
    this.xssPatterns = [
      /<script[^>]*>.*?<\/script>/gi,
      /<iframe[^>]*>.*?<\/iframe>/gi,
      /<object[^>]*>.*?<\/object>/gi,
      /<embed[^>]*>.*?<\/embed>/gi,
      /<link[^>]*>/gi,
      /<meta[^>]*>/gi,
      /javascript:/gi,
      /vbscript:/gi,
      /onload=/gi,
      /onerror=/gi,
      /onclick=/gi,
      /onmouseover=/gi,
      /onfocus=/gi,
      /onblur=/gi,
      /onchange=/gi,
      /onsubmit=/gi,
      /<svg[^>]*>.*?<\/svg>/gi,
      /data:text\/html/gi,
      /data:application\/javascript/gi
    ];

    // SQL injection patterns
    this.sqlPatterns = [
      /('|(\\')|(;)|(\\;)|(\\x27)|(\\x2D\\x2D))/gi,
      /(union|select|insert|delete|update|drop|create|alter|exec|execute)/gi,
      /(\s|^)(or|and)\s+[\w\s]*\s*[=<>]/gi,
      /\b(waitfor|delay)\b/gi,
      /\b(sp_|xp_)\w+/gi
    ];

    // NoSQL injection patterns
    this.nosqlPatterns = [
      /\$where/gi,
      /\$ne/gi,
      /\$gt/gi,
      /\$lt/gi,
      /\$regex/gi,
      /\$or/gi,
      /\$and/gi
    ];
  }

  // Main sanitization middleware
  sanitizeInput() {
    return (req, res, next) => {
      try {
        if (req.body) {
          req.body = this.sanitizeObject(req.body);
        }
        
        if (req.query) {
          req.query = this.sanitizeObject(req.query);
        }
        
        if (req.params) {
          req.params = this.sanitizeObject(req.params);
        }

        next();
      } catch (error) {
        console.error('🚨 Input sanitization error:', error);
        res.status(400).json({
          success: false,
          message: 'Invalid input detected',
          type: 'SANITIZATION_ERROR'
        });
      }
    };
  }

  // Sanitize object recursively
  sanitizeObject(obj) {
    if (typeof obj !== 'object' || obj === null) {
      return this.sanitizeValue(obj);
    }

    if (Array.isArray(obj)) {
      return obj.map(item => this.sanitizeObject(item));
    }

    const sanitized = {};
    for (const [key, value] of Object.entries(obj)) {
      const cleanKey = this.sanitizeValue(key);
      sanitized[cleanKey] = this.sanitizeObject(value);
    }

    return sanitized;
  }

  // Sanitize individual values
  sanitizeValue(value) {
    if (typeof value !== 'string') {
      return value;
    }

    let cleaned = value;

    // Remove XSS patterns
    this.xssPatterns.forEach(pattern => {
      cleaned = cleaned.replace(pattern, '');
    });

    // Check for SQL injection
    if (this.containsSQLInjection(cleaned)) {
      console.log('🚨 SQL injection attempt detected:', cleaned);
      return '[BLOCKED_SQL_INJECTION]';
    }

    // Check for NoSQL injection
    if (this.containsNoSQLInjection(cleaned)) {
      console.log('🚨 NoSQL injection attempt detected:', cleaned);
      return '[BLOCKED_NOSQL_INJECTION]';
    }

    // HTML encode dangerous characters
    cleaned = this.htmlEncode(cleaned);

    // Trim whitespace
    cleaned = cleaned.trim();

    return cleaned;
  }

  // Check for SQL injection patterns
  containsSQLInjection(input) {
    return this.sqlPatterns.some(pattern => pattern.test(input));
  }

  // Check for NoSQL injection patterns
  containsNoSQLInjection(input) {
    return this.nosqlPatterns.some(pattern => pattern.test(input));
  }

  // HTML encode dangerous characters
  htmlEncode(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  }

  // Sanitize rich text content (for admin product descriptions)
  sanitizeRichText(html) {
    if (!html || typeof html !== 'string') {
      return '';
    }

    // Allow only safe HTML tags for rich text
    const allowedTags = [
      'p', 'br', 'strong', 'b', 'em', 'i', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'ul', 'ol', 'li', 'blockquote', 'a', 'img', 'span', 'div'
    ];

    const allowedAttributes = {
      'a': ['href', 'title', 'target'],
      'img': ['src', 'alt', 'width', 'height', 'title'],
      'span': ['style'],
      'div': ['style']
    };

    // Remove script tags and dangerous attributes
    let cleaned = html;
    
    // Remove all script tags
    cleaned = cleaned.replace(/<script[^>]*>.*?<\/script>/gi, '');
    
    // Remove dangerous event handlers
    cleaned = cleaned.replace(/\s*on\w+\s*=\s*["'][^"']*["']/gi, '');
    
    // Remove javascript: and vbscript: protocols
    cleaned = cleaned.replace(/(javascript|vbscript):/gi, '');
    
    // Remove data: URLs except for images
    cleaned = cleaned.replace(/data:(?!image\/)/gi, '');

    return cleaned;
  }

  // Validate file upload
  validateFileUpload(file) {
    const allowedMimeTypes = [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/svg+xml'
    ];

    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new Error('Invalid file type. Only images are allowed.');
    }

    if (file.size > maxSize) {
      throw new Error('File too large. Maximum size is 5MB.');
    }

    // Generate safe filename
    const ext = file.originalname.split('.').pop();
    const safeName = crypto.randomBytes(16).toString('hex') + '.' + ext;

    return {
      ...file,
      filename: safeName,
      validated: true
    };
  }
}

module.exports = new InputSanitizer();
const db = require('../config/database');

class AuditLogger {
  constructor() {
    this.sensitiveFields = [
      'password', 'token', 'secret', 'key', 'auth', 'credential',
      'ssn', 'social', 'credit', 'card', 'cvv', 'pin'
    ];
  }

  // Log admin actions
  async logAdminAction(adminId, action, details = {}) {
    try {
      const logData = {
        admin_id: adminId,
        action_type: action,
        old_data: details.oldData ? this.sanitizeData(details.oldData) : null,
        new_data: details.newData ? this.sanitizeData(details.newData) : null,
        ip_address: details.ip || 'unknown',
        user_agent: details.userAgent || 'unknown',
        device_fingerprint: details.deviceFingerprint || null,
        resource_type: details.resourceType || null,
        resource_id: details.resourceId || null,
        metadata: details.metadata ? JSON.stringify(details.metadata) : null,
        timestamp: new Date()
      };

      await db.execute(`
        INSERT INTO admin_audit_logs (
          admin_id, action_type, old_data, new_data, ip_address, 
          user_agent, device_fingerprint, resource_type, resource_id, 
          metadata, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        logData.admin_id,
        logData.action_type,
        logData.old_data ? JSON.stringify(logData.old_data) : null,
        logData.new_data ? JSON.stringify(logData.new_data) : null,
        logData.ip_address,
        logData.user_agent,
        logData.device_fingerprint,
        logData.resource_type,
        logData.resource_id,
        logData.metadata,
        logData.timestamp
      ]);

      console.log(`📋 Admin Action Logged: ${action} by Admin ${adminId}`);
    } catch (error) {
      console.error('❌ Audit logging failed:', error);
    }
  }

  // Log security events
  async logSecurityEvent(eventType, details = {}) {
    try {
      const logData = {
        event_type: eventType,
        user_id: details.userId || null,
        admin_id: details.adminId || null,
        ip_address: details.ip || 'unknown',
        user_agent: details.userAgent || 'unknown',
        device_fingerprint: details.deviceFingerprint || null,
        severity: details.severity || 'medium',
        description: details.description || '',
        metadata: details.metadata ? JSON.stringify(details.metadata) : null,
        timestamp: new Date()
      };

      await db.execute(`
        INSERT INTO security_audit_logs (
          event_type, user_id, admin_id, ip_address, user_agent, 
          device_fingerprint, severity, description, metadata, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        logData.event_type,
        logData.user_id,
        logData.admin_id,
        logData.ip_address,
        logData.user_agent,
        logData.device_fingerprint,
        logData.severity,
        logData.description,
        logData.metadata,
        logData.timestamp
      ]);

      console.log(`🔒 Security Event Logged: ${eventType} - ${details.severity || 'medium'}`);
    } catch (error) {
      console.error('❌ Security audit logging failed:', error);
    }
  }

  // Middleware to automatically log admin actions
  logAdminMiddleware() {
    return async (req, res, next) => {
      if (!req.user || !req.user.isAdmin) {
        return next();
      }

      const originalSend = res.send;
      const startTime = Date.now();

      res.send = function(data) {
        const responseTime = Date.now() - startTime;
        
        // Log the admin action
        const actionType = `${req.method}_${req.route?.path || req.path}`.toUpperCase();
        
        auditLogger.logAdminAction(req.user.id, actionType, {
          ip: req.ip,
          userAgent: req.headers['user-agent'],
          deviceFingerprint: req.deviceFingerprint,
          resourceType: req.params.resourceType,
          resourceId: req.params.id,
          metadata: {
            method: req.method,
            path: req.path,
            query: req.query,
            responseTime,
            statusCode: res.statusCode
          }
        });

        originalSend.call(this, data);
      };

      next();
    };
  }

  // Sanitize sensitive data before logging
  sanitizeData(data) {
    if (!data || typeof data !== 'object') {
      return data;
    }

    const sanitized = Array.isArray(data) ? [] : {};

    for (const [key, value] of Object.entries(data)) {
      const keyLower = key.toLowerCase();
      const isSensitive = this.sensitiveFields.some(field => keyLower.includes(field));

      if (isSensitive) {
        sanitized[key] = '[REDACTED]';
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = this.sanitizeData(value);
      } else {
        sanitized[key] = value;
      }
    }

    return sanitized;
  }

  // Get audit logs with pagination
  async getAuditLogs(type = 'admin', page = 1, limit = 50, filters = {}) {
    const offset = (page - 1) * limit;
    const tableName = type === 'admin' ? 'admin_audit_logs' : 'security_audit_logs';
    
    let whereClause = 'WHERE 1=1';
    const params = [];

    if (filters.adminId) {
      whereClause += ' AND admin_id = ?';
      params.push(filters.adminId);
    }

    if (filters.actionType) {
      whereClause += ' AND action_type = ?';
      params.push(filters.actionType);
    }

    if (filters.startDate) {
      whereClause += ' AND created_at >= ?';
      params.push(filters.startDate);
    }

    if (filters.endDate) {
      whereClause += ' AND created_at <= ?';
      params.push(filters.endDate);
    }

    const [logs] = await db.execute(`
      SELECT * FROM ${tableName} 
      ${whereClause} 
      ORDER BY created_at DESC 
      LIMIT ? OFFSET ?
    `, [...params, limit, offset]);

    const [countResult] = await db.execute(`
      SELECT COUNT(*) as total FROM ${tableName} ${whereClause}
    `, params);

    return {
      logs,
      total: countResult[0].total,
      page,
      limit,
      totalPages: Math.ceil(countResult[0].total / limit)
    };
  }
}

const auditLogger = new AuditLogger();
module.exports = auditLogger;
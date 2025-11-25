const { pool } = require('../config/mockDb');

class AuditLog {
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS audit_logs (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        action VARCHAR(100) NOT NULL,
        resource VARCHAR(100) NOT NULL,
        resource_id INTEGER,
        details JSONB,
        ip_address INET,
        user_agent TEXT,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      
      CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
      CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);
      CREATE INDEX IF NOT EXISTS idx_audit_logs_timestamp ON audit_logs(timestamp);
    `;
    
    await pool.query(query);
  }

  static async log(logData) {
    const {
      user_id,
      action,
      resource,
      resource_id,
      details,
      ip_address,
      user_agent
    } = logData;

    const query = `
      INSERT INTO audit_logs (
        user_id, action, resource, resource_id, 
        details, ip_address, user_agent
      ) 
      VALUES ($1, $2, $3, $4, $5, $6, $7) 
      RETURNING *
    `;

    const values = [
      user_id,
      action,
      resource,
      resource_id,
      details ? JSON.stringify(details) : null,
      ip_address,
      user_agent
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async getByUserId(userId, limit = 50) {
    const query = `
      SELECT * FROM audit_logs 
      WHERE user_id = $1 
      ORDER BY timestamp DESC 
      LIMIT $2
    `;
    const result = await pool.query(query, [userId, limit]);
    return result.rows;
  }

  static async getByAction(action, limit = 100) {
    const query = `
      SELECT al.*, u.email, u.full_name 
      FROM audit_logs al
      LEFT JOIN users u ON al.user_id = u.id
      WHERE al.action = $1 
      ORDER BY al.timestamp DESC 
      LIMIT $2
    `;
    const result = await pool.query(query, [action, limit]);
    return result.rows;
  }
}

module.exports = AuditLog;
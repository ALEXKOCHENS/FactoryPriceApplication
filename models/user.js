const { pool } = require('../config/mockDb');

class User {
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL DEFAULT 'user',
        status VARCHAR(50) NOT NULL DEFAULT 'pending_verification',
        verification_token VARCHAR(255),
        verification_token_expires TIMESTAMP,
        password_reset_token VARCHAR(255),
        password_reset_expires TIMESTAMP,
        failed_login_attempts INTEGER DEFAULT 0,
        account_locked_until TIMESTAMP,
        last_login TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        created_by INTEGER REFERENCES users(id),
        CONSTRAINT valid_role CHECK (role IN ('user', 'super_admin', 'finance_admin', 'product_admin', 'support_admin')),
        CONSTRAINT valid_status CHECK (status IN ('active', 'pending_verification', 'suspended', 'inactive'))
      );
      
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
      CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
      CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
      CREATE INDEX IF NOT EXISTS idx_users_verification_token ON users(verification_token);
    `;
    
    await pool.query(query);
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await pool.query(query, [email]);
    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async findByRole(role) {
    const query = 'SELECT * FROM users WHERE role = $1';
    const result = await pool.query(query, [role]);
    return result.rows;
  }

  static async create(userData) {
    const {
      full_name,
      email,
      password,
      role = 'user',
      status = 'pending_verification',
      verification_token,
      verification_token_expires,
      created_by
    } = userData;

    const query = `
      INSERT INTO users (
        full_name, email, password, role, status, 
        verification_token, verification_token_expires, created_by
      ) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
      RETURNING *
    `;

    const values = [
      full_name,
      email,
      password,
      role,
      status,
      verification_token,
      verification_token_expires,
      created_by
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async updateStatus(id, status) {
    const query = 'UPDATE users SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *';
    const result = await pool.query(query, [status, id]);
    return result.rows[0];
  }

  static async updatePassword(id, password) {
    const query = `
      UPDATE users 
      SET password = $1, 
          verification_token = NULL, 
          verification_token_expires = NULL,
          updated_at = CURRENT_TIMESTAMP 
      WHERE id = $2 
      RETURNING *
    `;
    const result = await pool.query(query, [password, id]);
    return result.rows[0];
  }

  static async updateFailedAttempts(id, attempts, lockUntil = null) {
    const query = `
      UPDATE users 
      SET failed_login_attempts = $1, 
          account_locked_until = $2,
          updated_at = CURRENT_TIMESTAMP 
      WHERE id = $3 
      RETURNING *
    `;
    const result = await pool.query(query, [attempts, lockUntil, id]);
    return result.rows[0];
  }

  static async updateLastLogin(id) {
    const query = `
      UPDATE users 
      SET last_login = CURRENT_TIMESTAMP,
          failed_login_attempts = 0,
          account_locked_until = NULL,
          updated_at = CURRENT_TIMESTAMP 
      WHERE id = $1 
      RETURNING *
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async findByVerificationToken(token) {
    const query = `
      SELECT * FROM users 
      WHERE verification_token = $1 
      AND verification_token_expires > CURRENT_TIMESTAMP
    `;
    const result = await pool.query(query, [token]);
    return result.rows[0];
  }

  static async getAllAdmins() {
    const query = `
      SELECT id, full_name, email, role, status, created_at, last_login 
      FROM users 
      WHERE role IN ('super_admin', 'finance_admin', 'product_admin', 'support_admin')
      ORDER BY created_at DESC
    `;
    const result = await pool.query(query);
    return result.rows;
  }
}

module.exports = User;
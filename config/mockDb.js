// Mock database for testing when PostgreSQL is not available
class MockDatabase {
  constructor() {
    this.users = [];
    this.auditLogs = [];
    this.nextUserId = 1;
    this.nextAuditId = 1;
  }

  // Mock pool.query method
  async query(sql, params = []) {
    console.log('Mock DB Query:', sql, params);
    
    // Handle different SQL queries
    if (sql.includes('SELECT NOW()')) {
      return { rows: [{ now: new Date() }] };
    }
    
    if (sql.includes('CREATE TABLE') || sql.includes('CREATE INDEX')) {
      return { rows: [] };
    }
    
    if (sql.includes('SELECT * FROM users WHERE email = $1')) {
      const email = params[0];
      const user = this.users.find(u => u.email === email);
      return { rows: user ? [user] : [] };
    }
    
    if (sql.includes('SELECT * FROM users WHERE id = $1')) {
      const id = params[0];
      const user = this.users.find(u => u.id == id);
      return { rows: user ? [user] : [] };
    }
    
    if (sql.includes('SELECT * FROM users WHERE role = $1')) {
      const role = params[0];
      const users = this.users.filter(u => u.role === role);
      return { rows: users };
    }
    
    if (sql.includes('INSERT INTO users')) {
      const [full_name, email, password, role, status, verification_token, verification_token_expires, created_by] = params;
      const newUser = {
        id: this.nextUserId++,
        full_name,
        email,
        password,
        role,
        status,
        verification_token,
        verification_token_expires,
        created_by,
        failed_login_attempts: 0,
        account_locked_until: null,
        last_login: null,
        created_at: new Date(),
        updated_at: new Date()
      };
      this.users.push(newUser);
      return { rows: [newUser] };
    }
    
    if (sql.includes('UPDATE users SET status = $1')) {
      const [status, id] = params;
      const user = this.users.find(u => u.id == id);
      if (user) {
        user.status = status;
        user.updated_at = new Date();
        return { rows: [user] };
      }
      return { rows: [] };
    }
    
    if (sql.includes('UPDATE users SET password = $1')) {
      const [password, id] = params;
      const user = this.users.find(u => u.id == id);
      if (user) {
        user.password = password;
        user.verification_token = null;
        user.verification_token_expires = null;
        user.updated_at = new Date();
        return { rows: [user] };
      }
      return { rows: [] };
    }
    
    if (sql.includes('UPDATE users SET last_login = CURRENT_TIMESTAMP')) {
      const [id] = params;
      const user = this.users.find(u => u.id == id);
      if (user) {
        user.last_login = new Date();
        user.failed_login_attempts = 0;
        user.account_locked_until = null;
        user.updated_at = new Date();
        return { rows: [user] };
      }
      return { rows: [] };
    }
    
    if (sql.includes('SELECT * FROM users WHERE verification_token = $1')) {
      const token = params[0];
      const user = this.users.find(u => u.verification_token === token && 
        new Date(u.verification_token_expires) > new Date());
      return { rows: user ? [user] : [] };
    }
    
    if (sql.includes('INSERT INTO audit_logs')) {
      const [user_id, action, resource, resource_id, details, ip_address, user_agent] = params;
      const newLog = {
        id: this.nextAuditId++,
        user_id,
        action,
        resource,
        resource_id,
        details,
        ip_address,
        user_agent,
        timestamp: new Date()
      };
      this.auditLogs.push(newLog);
      return { rows: [newLog] };
    }
    
    if (sql.includes('SELECT id, full_name, email, role, status, created_at, last_login FROM users WHERE role IN')) {
      const adminUsers = this.users.filter(u => 
        ['super_admin', 'finance_admin', 'product_admin', 'support_admin'].includes(u.role)
      );
      return { rows: adminUsers };
    }
    
    // Default return
    return { rows: [] };
  }
}

const mockDb = new MockDatabase();

const testConnection = async () => {
  console.log('Using Mock Database for testing');
  return true;
};

module.exports = { 
  pool: mockDb, 
  testConnection 
};
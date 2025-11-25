const { Pool } = require('pg');
require('dotenv').config();

// Use DATABASE_URL for Railway deployment
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 10,
  min: 2,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on('error', (err) => {
  console.error('Database pool error:', err.message);
});

pool.on('connect', (client) => {
  console.log('Database client connected');
});

const db = {
  async query(text, params) {
    try {
      return await pool.query(text, params);
    } catch (err) {
      console.error('Database query error:', err.message);
      throw err;
    }
  },
  
  async connect() {
    try {
      return await pool.connect();
    } catch (err) {
      console.error('Database connect error:', err.message);
      throw err;
    }
  },
  
  async end() {
    return pool.end();
  },
  
  isConnected() {
    return true;
  }
};

async function testConnection() {
  try {
    console.log('Testing database connection...');
    const client = await pool.connect();
    
    const result = await client.query('SELECT NOW() as current_time, version() as db_version');
    console.log('Database connected successfully');
    console.log('Database time:', result.rows[0].current_time);
    
    client.release();
    return true;
  } catch (err) {
    console.error('Database connection failed:', err.message);
    return false;
  }
}

if (process.env.NODE_ENV !== 'test') {
  setTimeout(testConnection, 2000);
}

module.exports = db;
const { Pool } = require("pg");
require("dotenv").config();

async function addTempRegistrationsTable() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false,
    },
  });

  try {
    console.log("🔄 Adding temp_registrations table...");

    const sql = `
    -- Temporary registrations for two-step registration process
    CREATE TABLE IF NOT EXISTS temp_registrations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        password_hash VARCHAR(255) NOT NULL,
        temp_token_hash VARCHAR(255) NOT NULL,
        otp_hash VARCHAR(255) NOT NULL,
        expires_at TIMESTAMP NOT NULL,
        ip_address VARCHAR(45),
        user_agent TEXT,
        device_fingerprint VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_temp_token ON temp_registrations(temp_token_hash);
    CREATE INDEX IF NOT EXISTS idx_temp_email ON temp_registrations(email);
    CREATE INDEX IF NOT EXISTS idx_temp_expires ON temp_registrations(expires_at);
    `;

    await pool.query(sql);

    console.log("✅ temp_registrations table added successfully!");
  } catch (error) {
    console.error("❌ Failed to add table:", error.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

addTempRegistrationsTable();

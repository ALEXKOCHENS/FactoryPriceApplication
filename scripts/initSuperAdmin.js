require("dotenv").config();
const bcrypt = require("bcryptjs");
const { Client } = require("pg");

const initSuperAdmin = async () => {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  try {
    await client.connect();
    console.log("Initializing Super Admin...");

    // Check if super admin already exists
    const existingAdmin = await client.query(
      "SELECT id FROM users WHERE email = $1 AND role = $2",
      [process.env.SUPERADMIN_EMAIL, "super_admin"]
    );

    if (existingAdmin.rows.length > 0) {
      console.log("Super Admin already exists");
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(
      process.env.SUPERADMIN_PASSWORD,
      12
    );

    // Create super admin
    const result = await client.query(
      `
      INSERT INTO users (
        email, password_hash, first_name, last_name, 
        role, is_email_verified, is_active, created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
      RETURNING id, email, first_name, last_name
    `,
      [
        process.env.SUPERADMIN_EMAIL,
        hashedPassword,
        process.env.SUPERADMIN_FIRST_NAME,
        process.env.SUPERADMIN_LAST_NAME,
        "super_admin",
        true,
        true,
      ]
    );

    console.log("Super Admin created successfully:");
    console.log(`Email: ${result.rows[0].email}`);
    console.log(
      `Name: ${result.rows[0].first_name} ${result.rows[0].last_name}`
    );
    console.log(`ID: ${result.rows[0].id}`);
  } catch (error) {
    console.error("Failed to create Super Admin:", error);
  } finally {
    await client.end();
  }
};

module.exports = initSuperAdmin;

if (require.main === module) {
  initSuperAdmin();
}

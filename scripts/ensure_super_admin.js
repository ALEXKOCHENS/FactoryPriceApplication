// This script runs on application startup to ensure there's always a super admin account

require("dotenv").config();
const bcrypt = require("bcryptjs");
const knexConfig = require("../knexfile");
const knex = require("knex")(knexConfig.development);

async function ensureSuperAdminExists() {
  try {
    console.log("Checking for super admin account...");

    // Get super admin credentials from environment
    const email = process.env.SUPERADMIN_EMAIL;
    const password = process.env.SUPERADMIN_PASSWORD;
    const firstName = process.env.SUPERADMIN_FIRST_NAME || "Alex";
    const lastName = process.env.SUPERADMIN_LAST_NAME || "Kochens";

    if (!email || !password) {
      console.warn("Super admin credentials not found in .env file");
      console.warn("Please set SUPERADMIN_EMAIL and SUPERADMIN_PASSWORD");
      return;
    }

    // Check if super admin already exists
    const existingAdmin = await knex("admins").where("email", email).first();

    if (existingAdmin) {
      console.log("Super admin account already exists");
      return;
    }

    console.log("Creating super admin account...");

    // Get or create super_admin role
    let superAdminRole = await knex("roles")
      .where("name", "super_admin")
      .first();

    if (!superAdminRole) {
      console.log("   Creating super_admin role...");
      const [roleId] = await knex("roles")
        .insert({
          name: "super_admin",
          description: "Super Administrator with full system access",
          permissions: JSON.stringify({
            all: true,
            users: { create: true, read: true, update: true, delete: true },
            products: { create: true, read: true, update: true, delete: true },
            orders: { create: true, read: true, update: true, delete: true },
            settings: { create: true, read: true, update: true, delete: true },
            reports: { create: true, read: true, update: true, delete: true },
          }),
        })
        .returning("id");

      superAdminRole = { id: roleId };
    }

    // Hash the password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create super admin
    await knex("admins").insert({
      username: email.split("@")[0], // Use email prefix as username
      email: email,
      password_hash: passwordHash,
      role_id: superAdminRole.id,
      is_active: true,
      is_locked: false,
      failed_login_attempts: 0,
      two_factor_enabled: false,
      password_updated_at: knex.fn.now(),
    });

    console.log("Super admin created successfully");
    console.log(`Email: ${email}`);
    console.log(`Username: ${email.split("@")[0]}`);
    console.log(`Name: ${firstName} ${lastName}`);
  } catch (error) {
    console.error("Error ensuring super admin exists:", error.message);
    // Don't throw - we don't want to crash the app if this fails
  }
}

// Export for use in server.js
module.exports = ensureSuperAdminExists;

// Allow running standalone
if (require.main === module) {
  ensureSuperAdminExists()
    .then(() => {
      console.log("Super admin check complete");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Error:", error);
      process.exit(1);
    })
    .finally(() => {
      knex.destroy();
    });
}

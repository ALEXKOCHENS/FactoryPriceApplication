/**
 * Seed: Create super admin account
 */

require("dotenv").config();
const bcrypt = require("bcryptjs");

exports.seed = async function (knex) {
  // Get super admin credentials from environment
  const email = process.env.SUPERADMIN_EMAIL;
  const password = process.env.SUPERADMIN_PASSWORD;
  const firstName = process.env.SUPERADMIN_FIRST_NAME || "Alex";
  const lastName = process.env.SUPERADMIN_LAST_NAME || "Kochens";

  if (!email || !password) {
    console.warn("Super admin credentials not found in .env file");
    console.warn("   Please set SUPERADMIN_EMAIL and SUPERADMIN_PASSWORD");
    return;
  }

  // Check if super admin already exists
  const existingAdmin = await knex("admins").where("email", email).first();

  if (existingAdmin) {
    console.log("Super admin already exists, skipping creation");
    return;
  }

  // Hash the password
  const passwordHash = await bcrypt.hash(password, 10);

  // Get super_admin role
  const superAdminRole = await knex("roles")
    .where("name", "super_admin")
    .first();

  if (!superAdminRole) {
    console.error("Super admin role not found. Please run roles seed first.");
    return;
  }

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
};

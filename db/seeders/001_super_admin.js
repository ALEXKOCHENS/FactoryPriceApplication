const bcrypt = require("bcryptjs");
const config = require("../../src/config/environment");

const hashPassword = async (password) => {
  return await bcrypt.hash(password, 12);
};

exports.seed = async function (knex) {
  // Check if super admin already exists
  const existingSuperAdmin = await knex("admins")
    .where({ role: "SUPER_ADMIN", status: "active" })
    .first();

  if (existingSuperAdmin) {
    console.log("Super admin already exists, skipping seed");
    return;
  }

  const passwordHash = await hashPassword(config.superadmin.password);

  // Insert super admin
  await knex("admins").insert({
    email: config.superadmin.email,
    password_hash: passwordHash,
    first_name: config.superadmin.firstName,
    last_name: config.superadmin.lastName,
    role: "SUPER_ADMIN",
    status: "active",
    invited_by: null,
    invite_issued_at: null,
    invite_expires_at: null,
    mfa_enabled: false,
    login_attempts: 0,
    lock_until: null,
    created_at: new Date(),
    updated_at: new Date(),
  });

  console.log("Super admin created successfully");
};

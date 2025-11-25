const Admin = require("../../src/models/Admin");
const config = require("../../src/config/environment");

const initSuperAdmin = async () => {
  try {
    // Check if super admin already exists
    const existingSuperAdmin = await Admin.findOne({
      where: { role: "SUPER_ADMIN", status: "active" },
    });

    if (existingSuperAdmin) {
      console.log("Super admin already exists");
      return;
    }

    // Create super admin
    await Admin.create({
      email: config.superadmin.email,
      password_hash: config.superadmin.password,
      first_name: config.superadmin.firstName,
      last_name: config.superadmin.lastName,
      role: "SUPER_ADMIN",
      status: "active",
      invited_by: null,
      invite_issued_at: null,
      invite_expires_at: null,
    });

    console.log("Super admin created successfully");
  } catch (error) {
    console.error("Error creating super admin:", error);
    throw error;
  }
};

module.exports = initSuperAdmin;

require("dotenv").config();
const knexConfig = require("../knexfile");
const knex = require("knex")(knexConfig.development);

async function verifySuperAdmin() {
  try {
    console.log("Verifying super admin account...\n");

    // Check if super admin exists
    const superAdmin = await knex("admins")
      .where("email", process.env.SUPERADMIN_EMAIL)
      .first();

    if (!superAdmin) {
      console.log("Super admin not found!");
      return false;
    }

    console.log("Super admin found:");
    console.log(`ID: ${superAdmin.id}`);
    console.log(`Username: ${superAdmin.username}`);
    console.log(`Email: ${superAdmin.email}`);
    console.log(`Role ID: ${superAdmin.role_id}`);
    console.log(`Is Active: ${superAdmin.is_active}`);
    console.log(`Is Locked: ${superAdmin.is_locked}`);
    console.log(`2FA Enabled: ${superAdmin.two_factor_enabled}`);
    console.log(`Created: ${superAdmin.created_at}`);

    // Check role
    const role = await knex("roles").where("id", superAdmin.role_id).first();

    if (role) {
      console.log(`Super admin role: ${role.name}`);
      console.log(`   Description: ${role.description}`);
    }

    // Check admins table structure
    console.log("Admins table columns:");
    const columns = await knex("admins").columnInfo();
    Object.keys(columns).forEach((col) => {
      console.log(`   - ${col} (${columns[col].type})`);
    });

    return true;
  } catch (error) {
    console.error("Error verifying super admin:", error);
    return false;
  } finally {
    await knex.destroy();
  }
}

verifySuperAdmin();

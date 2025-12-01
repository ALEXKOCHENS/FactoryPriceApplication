require("dotenv").config();
const knex = require("../src/db/knex");

const markMigrationsComplete = async () => {
  try {
    console.log("Marking existing migrations as completed...");

    const migrations = [
      "20240101000000_create_admins_table.js",
      "20240101000002_create_admin_audit_logs_table.js",
      "20240101000002_create_admin_invites_table.js",
      "20240101000004_create_users_table.js",
    ];

    for (const migration of migrations) {
      const exists = await knex("knex_migrations")
        .where("name", migration)
        .first();
      if (!exists) {
        await knex("knex_migrations").insert({
          name: migration,
          batch: 1,
          migration_time: new Date(),
        });
        console.log(`   ✓ Marked ${migration} as completed`);
      } else {
        console.log(`   - ${migration} already marked`);
      }
    }

    console.log("Migrations marked as completed");
  } catch (error) {
    console.error("Failed to mark migrations:", error);
  } finally {
    await knex.destroy();
  }
};

markMigrationsComplete();

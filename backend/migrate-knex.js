const knex = require("knex");
const knexConfig = require("../knexfile.js");
require("dotenv").config();

async function runMigrations() {
  const environment = process.env.NODE_ENV || "development";
  const config = knexConfig[environment];

  console.log(`Running migrations in ${environment} environment...`);

  const db = knex(config);

  try {
    await db.migrate.latest();
    console.log("Migrations completed successfully!");
  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exit(1);
  } finally {
    await db.destroy();
  }
}

runMigrations();

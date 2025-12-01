require("dotenv").config();
const knexConfig = require("../knexfile");
const knex = require("knex")(knexConfig.development);

async function dropAllTables() {
  try {
    console.log("Starting to drop all tables...");

    // Get all table names
    const tables = await knex.raw(`
      SELECT tablename 
      FROM pg_tables 
      WHERE schemaname = 'public'
    `);

    if (tables.rows.length === 0) {
      console.log("No tables found in the database.");
      return;
    }

    console.log(`Found ${tables.rows.length} tables to drop.`);

    // Drop all tables with CASCADE
    for (const table of tables.rows) {
      console.log(`   Dropping table: ${table.tablename}`);
      await knex.raw(`DROP TABLE IF EXISTS "${table.tablename}" CASCADE`);
    }

    // Also drop knex_migrations and knex_migrations_lock
    await knex.raw("DROP TABLE IF EXISTS knex_migrations CASCADE");
    await knex.raw("DROP TABLE IF EXISTS knex_migrations_lock CASCADE");

    console.log("All tables dropped successfully!");
  } catch (error) {
    console.error("Error dropping tables:", error);
    throw error;
  } finally {
    await knex.destroy();
  }
}

dropAllTables();

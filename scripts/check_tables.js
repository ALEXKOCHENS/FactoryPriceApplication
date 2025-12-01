const knex = require('../src/config/database');

async function checkTables() {
  try {
    const result = await knex.raw("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
    console.log("Existing tables:");
    result.rows.forEach(row => console.log(`- ${row.table_name}`));
    process.exit(0);
  } catch (error) {
    console.error("Error checking tables:", error);
    process.exit(1);
  }
}

checkTables();

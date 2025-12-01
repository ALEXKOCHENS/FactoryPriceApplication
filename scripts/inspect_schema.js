const knex = require('../src/config/database');

async function inspectSchema() {
  try {
    const tables = ['user_refresh_tokens', 'admins', 'users', 'customers'];
    for (const table of tables) {
      const exists = await knex.schema.hasTable(table);
      if (exists) {
        const columns = await knex.table(table).columnInfo();
        console.log(`\nSchema for ${table}:`);
        console.log(columns);
      } else {
        console.log(`\nTable ${table} does not exist.`);
      }
    }
    process.exit(0);
  } catch (error) {
    console.error("Error inspecting schema:", error);
    process.exit(1);
  }
}

inspectSchema();

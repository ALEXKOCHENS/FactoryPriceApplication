const knex = require("../db/knex");

const testConnection = async () => {
  try {
    // Test connection by running a simple query
    await knex.raw("SELECT 1");
    console.log("Database connection established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exit(1);
  }
};

module.exports = knex;

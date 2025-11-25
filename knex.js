const config = require("./src/config/environment");

module.exports = {
  development: {
    client: "postgresql",
    connection: config.database.url,
    pool: {
      min: 2,
      max: 10,
    },
    migrations: {
      directory: "./src/db/migrations",
      tableName: "knex_migrations",
    },
    seeds: {
      directory: "./src/db/seeders",
    },
  },

  production: {
    client: "postgresql",
    connection: config.database.url,
    pool: {
      min: 2,
      max: 10,
    },
    migrations: {
      directory: "./src/db/migrations",
      tableName: "knex_migrations",
    },
    seeds: {
      directory: "./src/db/seeders",
    },
  },
};

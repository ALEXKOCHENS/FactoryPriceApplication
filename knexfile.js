require("dotenv").config();

module.exports = {
  development: {
    client: "postgresql",
    connection: {
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    },
    migrations: { directory: "./db/migrations" },
    seeds: { directory: "./db/seeds" },
  },

  production: {
    client: "postgresql",
    connection: {
      connectionString: process.env.DATABASE_URL,
      ssl: {
        require: true,
        rejectUnauthorized: false,   // ⬅ IMPORTANT FIX
      },
    },
    migrations: { directory: "./db/migrations" },
    seeds: { directory: "./db/seeds" },
  },
};

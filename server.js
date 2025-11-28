require("dotenv").config();
const app = require("./src/app");
const config = require("./src/config/environment");
const knex = require("./src/config/database");
const initSuperAdmin = require("./scripts/initSuperAdmin");

const runMigrations = async () => {
  try {
    const [batchNo, log] = await knex.migrate.latest();
    if (log.length === 0) {
      console.log("Database is already up to date");
    } else {
      console.log(`Ran ${log.length} migrations(s) on batch ${batchNo}:`);
      log.forEach((migration) => console.log(`   ↳ ${migration}`));
    }
  } catch (error) {
    console.error("Migration failed:", error);
    throw error;
  }
};

const runSeeders = async () => {
  try {
    const seedFiles = await knex.seed.run();
    if (seedFiles.length === 0) {
      console.log("No seed files to run");
    } else {
      console.log(`Ran ${seedFiles.length} seeder(s):`);
      seedFiles.forEach((file) => console.log(`   ↳ ${file}`));
    }
  } catch (error) {
    console.error("Seeding failed:", error);
    throw error;
  }
};

const startServer = async () => {
  try {
    await knex.raw("SELECT 1");
    console.log("Database connected successfully");

    const PORT = process.env.PORT || config.port;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Environment: ${config.env}`);
      console.log(`Admin API: http://localhost:${PORT}/api/v1/auth/admin`);
      console.log(`Health check: http://localhost:${PORT}/health`);
      console.log(`API Info: http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
  process.exit(1);
});

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  process.exit(1);
});

startServer();

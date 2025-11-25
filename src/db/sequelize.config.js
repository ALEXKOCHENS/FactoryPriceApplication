const config = require("../config/environment");

module.exports = {
  development: {
    url: config.database.url,
    dialect: "postgres",
    migrationStorageTableName: "sequelize_meta",
  },
  production: {
    url: config.database.url,
    dialect: "postgres",
    migrationStorageTableName: "sequelize_meta",
  },
};

require('dotenv').config();
const knex = require('../src/db/knex');

const resetMigrations = async () => {
  try {
    console.log('🔄 Resetting migration state...');
    
    // Drop the migrations table to reset state
    await knex.raw('DROP TABLE IF EXISTS knex_migrations CASCADE');
    await knex.raw('DROP TABLE IF EXISTS knex_migrations_lock CASCADE');
    
    console.log('✅ Migration state reset successfully');
    console.log('📝 You can now run migrations with: npm run migrate:latest');
    
  } catch (error) {
    console.error('❌ Failed to reset migrations:', error);
  } finally {
    await knex.destroy();
  }
};

resetMigrations();
require('dotenv').config();
const knexConfig = require('../knexfile');
const knex = require('knex')(knexConfig.development);

async function verifyTables() {
  try {
    console.log('🔍 Verifying tables...\n');
    
    // Get all table names
    const result = await knex.raw(`
      SELECT tablename 
      FROM pg_tables 
      WHERE schemaname = 'public'
      ORDER BY tablename
    `);
    
    const tables = result.rows.map(row => row.tablename);
    
    console.log(`✅ Found ${tables.length} tables in the database:\n`);
    tables.forEach((table, index) => {
      console.log(`   ${index + 1}. ${table}`);
    });
    
    console.log('\n📊 Expected 31 tables (29 business tables + 2 knex tables)');
    console.log(`   Actual: ${tables.length} tables`);
    
    if (tables.length === 31) {
      console.log('\n✅ All tables created successfully!');
    } else {
      console.log('\n⚠️  Table count mismatch!');
    }
    
  } catch (error) {
    console.error('❌ Error verifying tables:', error);
    throw error;
  } finally {
    await knex.destroy();
  }
}

verifyTables();

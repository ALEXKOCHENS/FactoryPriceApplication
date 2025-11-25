require('dotenv').config();
const { Client } = require('pg');

const checkDatabase = async () => {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('🔍 Checking existing database tables...\n');

    // Get all tables
    const tablesResult = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `);

    console.log('📋 Existing Tables:');
    tablesResult.rows.forEach(row => {
      console.log(`   • ${row.table_name}`);
    });

    // Check each table structure
    for (const table of tablesResult.rows) {
      const tableName = table.table_name;
      
      const columnsResult = await client.query(`
        SELECT column_name, data_type, is_nullable, column_default
        FROM information_schema.columns 
        WHERE table_name = $1 
        ORDER BY ordinal_position;
      `, [tableName]);

      console.log(`\n🔧 ${tableName} structure:`);
      columnsResult.rows.forEach(col => {
        console.log(`   - ${col.column_name}: ${col.data_type} ${col.is_nullable === 'NO' ? 'NOT NULL' : 'NULL'}`);
      });

      // Check row count
      const countResult = await client.query(`SELECT COUNT(*) FROM "${tableName}"`);
      console.log(`   📊 Rows: ${countResult.rows[0].count}`);
    }

  } catch (error) {
    console.error('❌ Database check failed:', error);
  } finally {
    await client.end();
  }
};

checkDatabase();
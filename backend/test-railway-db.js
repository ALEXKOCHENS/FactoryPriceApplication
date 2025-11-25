const { Pool } = require('pg');
require('dotenv').config();

async function testRailwayConnection() {
  console.log('Testing Railway PostgreSQL connection...');
  console.log('Host:', process.env.DB_HOST);
  console.log('Port:', process.env.DB_PORT);
  console.log('Database:', process.env.DB_NAME);
  console.log('User:', process.env.DB_USER);
  
  // Test with different SSL configurations
  const configs = [
    {
      name: 'SSL Required',
      config: {
        host: process.env.DB_HOST,
        port: parseInt(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        ssl: { rejectUnauthorized: false }
      }
    },
    {
      name: 'Connection String',
      config: {
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
      }
    },
    {
      name: 'No SSL',
      config: {
        host: process.env.DB_HOST,
        port: parseInt(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        ssl: false
      }
    }
  ];
  
  for (const { name, config } of configs) {
    console.log(`\nTrying ${name}...`);
    const pool = new Pool(config);
    
    try {
      const client = await pool.connect();
      console.log(`SUCCESS: ${name} works!`);
      
      const result = await client.query('SELECT NOW(), version()');
      console.log('Time:', result.rows[0].now);
      console.log('Version:', result.rows[0].version.split(' ')[0]);
      
      client.release();
      await pool.end();
      return name;
    } catch (err) {
      console.log(`FAILED: ${name} - ${err.message}`);
      await pool.end();
    }
  }
  
  return null;
}

testRailwayConnection().then(working => {
  if (working) {
    console.log(`\nWorking configuration: ${working}`);
  } else {
    console.log('\nNo configuration worked. Please check your Railway database credentials.');
  }
  process.exit(0);
});
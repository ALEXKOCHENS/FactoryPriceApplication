const { Pool } = require('pg');
require('dotenv').config();

async function testDifferentConfigs() {
  console.log('Testing different database configurations...');
  
  // Config 1: Using connection string with SSL
  const config1 = new Pool({
    connectionString: process.env.DATABASE_URL + '?sslmode=require',
    ssl: {
      rejectUnauthorized: false
    }
  });
  
  try {
    console.log('Testing config 1: Connection string with SSL...');
    const client1 = await config1.connect();
    console.log('Config 1: SUCCESS');
    client1.release();
    await config1.end();
    return 'config1';
  } catch (err) {
    console.log('Config 1: FAILED -', err.message);
    await config1.end();
  }
  
  // Config 2: Individual parameters
  const config2 = new Pool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {
      rejectUnauthorized: false
    }
  });
  
  try {
    console.log('Testing config 2: Individual parameters...');
    const client2 = await config2.connect();
    console.log('Config 2: SUCCESS');
    client2.release();
    await config2.end();
    return 'config2';
  } catch (err) {
    console.log('Config 2: FAILED -', err.message);
    await config2.end();
  }
  
  // Config 3: No SSL
  const config3 = new Pool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: false
  });
  
  try {
    console.log('Testing config 3: No SSL...');
    const client3 = await config3.connect();
    console.log('Config 3: SUCCESS');
    client3.release();
    await config3.end();
    return 'config3';
  } catch (err) {
    console.log('Config 3: FAILED -', err.message);
    await config3.end();
  }
  
  return 'none';
}

testDifferentConfigs().then(result => {
  console.log('Working configuration:', result);
  process.exit(0);
}).catch(err => {
  console.error('All configurations failed:', err);
  process.exit(1);
});
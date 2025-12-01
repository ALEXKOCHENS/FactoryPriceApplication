// Simple test to verify dashboard functionality
const knex = require('./src/config/database');
require('dotenv').config();

async function testDashboardData() {
  try {
    console.log('Testing dashboard data...');
    
    // Test user count
    const userCount = await knex('users').count('id as count').first();
    console.log('Total users:', userCount.count);
    
    // Test admin count  
    const adminCount = await knex('admins').count('id as count').first();
    console.log('Total admins:', adminCount.count);
    
    // Test orders count
    const orderCount = await knex('orders').count('id as count').first();
    console.log('Total orders:', orderCount.count);
    
    // Create a new test user to see if count changes
    console.log('\nCreating test user...');
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash('testpass123', 12);
    
    await knex('users').insert({
      full_name: 'Test User Dashboard',
      email: 'testdashboard@example.com',
      password_hash: hashedPassword,
      is_active: true,
      is_email_verified: true
    });
    
    // Check count again
    const newUserCount = await knex('users').count('id as count').first();
    console.log('New user count:', newUserCount.count);
    console.log('Change:', parseInt(newUserCount.count) - parseInt(userCount.count));
    
    process.exit(0);
  } catch (error) {
    console.error('Test error:', error);
    process.exit(1);
  }
}

testDashboardData();
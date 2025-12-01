const jwt = require('jsonwebtoken');
const knex = require('./src/config/database');
require('dotenv').config();

async function testDashboard() {
  try {
    // Get admin from database
    const admin = await knex('admins').select('id', 'username', 'role_id').first();
    
    if (!admin) {
      console.log('No admin found in database');
      return;
    }
    
    console.log('Found admin:', admin);
    
    // Generate token
    const token = jwt.sign(
      { 
        adminId: admin.id,
        username: admin.username,
        roleId: admin.role_id
      },
      process.env.JWT_ADMIN_SECRET,
      { expiresIn: '8h' }
    );
    
    console.log('Generated token:', token);
    
    // Test dashboard stats
    const fetch = require('node-fetch');
    
    const response = await fetch('http://localhost:3000/api/admin/dashboard/stats', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    const data = await response.json();
    console.log('Dashboard stats:', JSON.stringify(data, null, 2));
    
    // Test user stats
    const userResponse = await fetch('http://localhost:3000/api/admin/users/stats', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    const userData = await userResponse.json();
    console.log('User stats:', JSON.stringify(userData, null, 2));
    
    process.exit(0);
  } catch (error) {
    console.error('Test error:', error);
    process.exit(1);
  }
}

testDashboard();
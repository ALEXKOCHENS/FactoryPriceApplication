require('dotenv').config();
const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:3000';
const ADMIN_EMAIL = 'ofwonoalex256@gmail.com';
const ADMIN_PASSWORD = 'your-password-here'; // Replace with actual password

async function testAdminEndpoints() {
  try {
    console.log('Testing Admin Management Endpoints...\n');
    
    // 1. Test admin login
    console.log('1. Testing admin login...');
    const loginResponse = await fetch(`${BASE_URL}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD
      })
    });
    
    const loginData = await loginResponse.json();
    console.log('Login response:', loginData.success ? 'SUCCESS' : 'FAILED');
    
    if (!loginData.success) {
      console.log('Login failed, cannot test other endpoints');
      return;
    }
    
    const token = loginData.accessToken;
    console.log('Token obtained:', token ? 'YES' : 'NO');
    
    // 2. Test get all admins
    console.log('\n2. Testing get all admins...');
    const adminsResponse = await fetch(`${BASE_URL}/api/v1/admin/management`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const adminsData = await adminsResponse.json();
    console.log('Get admins response:', adminsData.status === 'success' ? 'SUCCESS' : 'FAILED');
    console.log('Number of admins found:', adminsData.data?.length || 0);
    
    // 3. Test get current admin
    console.log('\n3. Testing get current admin...');
    const currentAdminResponse = await fetch(`${BASE_URL}/api/v1/admin/management/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const currentAdminData = await currentAdminResponse.json();
    console.log('Get current admin response:', currentAdminData.status === 'success' ? 'SUCCESS' : 'FAILED');
    
    console.log('\nTest completed!');
    
  } catch (error) {
    console.error('Test error:', error.message);
  }
}

testAdminEndpoints();
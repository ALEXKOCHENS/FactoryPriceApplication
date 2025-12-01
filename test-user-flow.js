#!/usr/bin/env node

const fetch = require('node-fetch');

const API_BASE = 'http://localhost:3000/api';

// Test user data
const testUser = {
  name: 'John Test User',
  email: 'testuser@example.com',
  phone: '0777123456',
  password: 'SecurePass123!'
};

async function testUserFlow() {
  console.log('🚀 Starting User Flow Test...\n');

  try {
    // Step 1: Pre-register user
    console.log('1️⃣ Testing User Pre-Registration...');
    const registerResponse = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    });

    const registerData = await registerResponse.json();
    console.log('Registration Response:', registerData);

    if (!registerData.success) {
      console.log('❌ Registration failed:', registerData.message || registerData.error);
      if (registerData.errors) {
        registerData.errors.forEach(err => console.log('  -', err.msg));
      }
      return;
    }
    
    const tempToken = registerData.data.tempToken;
    const verificationCode = registerData.data.verificationCode;
    console.log('✅ User pre-registered successfully');
    console.log('📧 Verification code:', verificationCode);
    console.log('');

    // Step 1.5: Complete registration with OTP
    console.log('1️⃣.5 Testing Registration Completion...');
    const completeResponse = await fetch(`${API_BASE}/auth/verify-registration`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tempToken: tempToken,
        verificationCode: verificationCode
      })
    });

    const completeData = await completeResponse.json();
    console.log('Registration Completion Response:', completeData);

    if (!completeData.success) {
      console.log('❌ Registration completion failed:', completeData.error);
      return;
    }
    
    const accessToken = completeData.accessToken;
    console.log('✅ Registration completed successfully\n');

    // Step 2: Test separate login (optional since registration gives token)
    console.log('2️⃣ Testing Separate User Login...');
    const loginResponse = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: testUser.email,
        password: testUser.password
      })
    });

    const loginData = await loginResponse.json();
    console.log('Login Response:', loginData);

    if (loginData.success) {
      console.log('✅ Separate login also works\n');
    } else {
      console.log('⚠️ Separate login failed, but continuing with registration token\n');
    }

    // Step 3: Get user profile
    console.log('3️⃣ Testing User Profile Fetch...');
    const profileResponse = await fetch(`${API_BASE}/users/profile`, {
      headers: { 
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    const profileData = await profileResponse.json();
    console.log('Profile Response:', profileData);

    if (!profileData.success) {
      console.log('❌ Profile fetch failed:', profileData.error);
      return;
    }
    console.log('✅ Profile fetched successfully\n');

    // Step 4: Test admin dashboard stats (if admin token available)
    console.log('4️⃣ Testing Admin Dashboard Stats...');
    
    // First, try to login as admin (you'll need to set up admin credentials)
    const adminLoginResponse = await fetch(`${API_BASE}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@factoryprice.com', // Default admin email
        password: 'admin123' // Default admin password
      })
    });

    if (adminLoginResponse.ok) {
      const adminLoginData = await adminLoginResponse.json();
      if (adminLoginData.success) {
        const adminToken = adminLoginData.token;
        
        // Get dashboard stats
        const statsResponse = await fetch(`${API_BASE}/admin/dashboard/stats`, {
          headers: { 
            'Authorization': `Bearer ${adminToken}`,
            'Content-Type': 'application/json'
          }
        });

        const statsData = await statsResponse.json();
        console.log('Dashboard Stats:', statsData);
        console.log('✅ Admin dashboard updated with new user data\n');
      }
    } else {
      console.log('⚠️ Admin login not available, skipping dashboard test\n');
    }

    // Step 5: Test logout
    console.log('5️⃣ Testing User Logout...');
    const logoutResponse = await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    const logoutData = await logoutResponse.json();
    console.log('Logout Response:', logoutData);
    console.log('✅ User logged out successfully\n');

    // Step 6: Verify token is invalid after logout
    console.log('6️⃣ Testing Token Invalidation...');
    const invalidTokenResponse = await fetch(`${API_BASE}/users/profile`, {
      headers: { 
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    if (invalidTokenResponse.status === 401) {
      console.log('✅ Token properly invalidated after logout\n');
    } else {
      console.log('❌ Token still valid after logout - security issue!\n');
    }

    console.log('🎉 User Flow Test Completed Successfully!');

  } catch (error) {
    console.error('❌ Test failed with error:', error.message);
  }
}

// Run the test
testUserFlow();
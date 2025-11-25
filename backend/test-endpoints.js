const express = require('express');
const app = express();

// Middleware to log all routes
function logRoutes(app) {
  const routes = [];
  
  function extractRoutes(stack, basePath = '') {
    stack.forEach(layer => {
      if (layer.route) {
        const methods = Object.keys(layer.route.methods).join(', ').toUpperCase();
        routes.push(`${methods} ${basePath}${layer.route.path}`);
      } else if (layer.name === 'router' && layer.handle.stack) {
        const routerPath = layer.regexp.source
          .replace('\\/?', '')
          .replace('(?=\\/|$)', '')
          .replace(/\\\//g, '/')
          .replace(/\$.*/, '');
        extractRoutes(layer.handle.stack, basePath + routerPath);
      }
    });
  }
  
  extractRoutes(app._router.stack);
  return routes;
}

// Load the actual server routes
require('./src/server');

// Wait for routes to be registered
setTimeout(() => {
  console.log('\n=== FACTORYPRICE API ENDPOINTS ===\n');
  
  const routes = logRoutes(app);
  
  // Manual route listing since the app is in another file
  const endpoints = [
    'GET /',
    'GET /health',
    'POST /api/auth/register',
    'POST /api/auth/login',
    'POST /api/auth/verify-email',
    'POST /api/auth/logout',
    'POST /api/auth/resend-verification'
  ];
  
  endpoints.forEach(endpoint => {
    console.log(`${endpoint}`);
  });
  
  console.log('\n=== TESTING COMMANDS ===\n');
  
  console.log('# Test API Info');
  console.log('curl -X GET http://localhost:3001/\n');
  
  console.log('# Test Health Check');
  console.log('curl -X GET http://localhost:3001/health\n');
  
  console.log('# Test User Registration');
  console.log(`curl -X POST http://localhost:3001/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+1234567890",
    "password": "TestPass123!"
  }'\n`);
  
  console.log('# Test User Login');
  console.log(`curl -X POST http://localhost:3001/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "test@example.com",
    "password": "TestPass123!"
  }'\n`);
  
  console.log('# Test Email Verification');
  console.log(`curl -X POST http://localhost:3001/api/auth/verify-email \\
  -H "Content-Type: application/json" \\
  -d '{
    "userId": 1,
    "code": "123456"
  }'\n`);
  
  console.log('=== SERVER INFO ===\n');
  console.log('Server: http://localhost:3001');
  console.log('Environment: development');
  console.log('Database: Railway PostgreSQL');
  console.log('Security: Rate limiting enabled');
  
  process.exit(0);
}, 100);
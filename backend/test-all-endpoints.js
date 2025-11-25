console.log('\n=== FACTORYPRICE API ENDPOINTS ===\n');

console.log('=== MAIN APPLICATION ROUTES ===');
console.log('GET /                    - Main application homepage');
console.log('GET /login               - Login page');
console.log('GET /register            - Registration page');
console.log('GET /verify-email        - Email verification page');
console.log('GET /dashboard           - User dashboard page');

console.log('\n=== API AUTHENTICATION ROUTES ===');
console.log('POST /api/auth/register  - User registration');
console.log('POST /api/auth/login     - User login');
console.log('POST /api/auth/verify-email - Email verification');
console.log('POST /api/auth/logout    - User logout');
console.log('POST /api/auth/resend-verification - Resend verification code');

console.log('\n=== API ADMIN ROUTES ===');
console.log('POST /api/admin/login    - Admin login');
console.log('GET /api/admin/dashboard - Admin dashboard');
console.log('GET /api/admin/users     - Admin users management');
console.log('GET /api/admin/settings  - Admin settings');

console.log('\n=== API USER ROUTES ===');
console.log('GET /api/users/profile   - User profile');
console.log('GET /api/users/dashboard - User dashboard data');
console.log('GET /api/users/orders    - User orders');
console.log('GET /api/users/settings  - User settings');

console.log('\n=== SYSTEM ROUTES ===');
console.log('GET /health              - Health check');

console.log('\n=== TESTING COMMANDS ===\n');

console.log('# Test Main App');
console.log('curl http://localhost:3001/');
console.log('curl http://localhost:3001/login');
console.log('curl http://localhost:3001/register\n');

console.log('# Test Authentication API');
console.log('curl -X POST http://localhost:3001/api/auth/register \\');
console.log('  -H "Content-Type: application/json" \\');
console.log('  -d \'{"name":"Test User","email":"test@example.com","password":"TestPass123!"}\'\n');

console.log('curl -X POST http://localhost:3001/api/auth/login \\');
console.log('  -H "Content-Type: application/json" \\');
console.log('  -d \'{"email":"test@example.com","password":"TestPass123!"}\'\n');

console.log('# Test Admin API');
console.log('curl -X POST http://localhost:3001/api/admin/login');
console.log('curl http://localhost:3001/api/admin/dashboard');
console.log('curl http://localhost:3001/api/admin/users\n');

console.log('# Test User API');
console.log('curl http://localhost:3001/api/users/profile');
console.log('curl http://localhost:3001/api/users/dashboard');
console.log('curl http://localhost:3001/api/users/orders\n');

console.log('# Test System');
console.log('curl http://localhost:3001/health\n');

console.log('=== SERVER INFO ===');
console.log('Local: http://localhost:3001');
console.log('Production: https://your-railway-domain.railway.app');
console.log('Database: Connected to Railway PostgreSQL');
console.log('Security: Rate limiting + CSRF protection enabled\n');
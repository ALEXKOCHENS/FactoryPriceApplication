# Admin System Documentation

## Overview
Complete admin management system with authentication, roles, and dashboard.

## Admin Roles
- **SUPER_ADMIN**: Full access, can manage all admins
- **FINANCE_ADMIN**: Finance dashboard and reports
- **PRODUCT_ADMIN**: Product management
- **SUPPORT_ADMIN**: Customer support tools

## Database Tables

### admins
```sql
id (UUID) - Primary key
first_name (VARCHAR) - Admin first name
last_name (VARCHAR) - Admin last name
email (VARCHAR) - Unique email
password_hash (VARCHAR) - Encrypted password
role (ENUM) - SUPER_ADMIN, FINANCE_ADMIN, PRODUCT_ADMIN, SUPPORT_ADMIN
status (ENUM) - pending, active, suspended, deleted
mfa_enabled (BOOLEAN) - Multi-factor auth status
mfa_secret (VARCHAR) - TOTP secret key
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### admin_invites
```sql
id (UUID) - Primary key
email (VARCHAR) - Invited email
role (ENUM) - Admin role
token (VARCHAR) - Invite token
expires_at (TIMESTAMP) - Token expiry
created_by (UUID) - Who sent invite
created_at (TIMESTAMP)
```

### dashboard_baselines
```sql
id (UUID) - Primary key
metric_name (VARCHAR) - Metric identifier
baseline_value (DECIMAL) - Reset baseline
reset_by (UUID) - Admin who reset
reset_reason (TEXT) - Why reset
reset_at (TIMESTAMP)
```

## Authentication Flow

### 1. Super Admin Login
- Email: `ofwonoalex256@gmail.com`
- Password: `alexkochens274!FPsAdmin`
- URL: `/admin/login.html`

### 2. Login Process
1. Enter email/password
2. System checks credentials
3. JWT token created
4. Redirect to role dashboard

### 3. Role Redirects
- SUPER_ADMIN → `/admin/superadmin.html`
- FINANCE_ADMIN → `/admin/financeadmin.html`
- PRODUCT_ADMIN → `/admin/productadmin.html`
- SUPPORT_ADMIN → `/admin/supportadmin.html`

## Admin Management

### Create New Admin
1. Super admin goes to admin management
2. Click "Invite Admin"
3. Enter email and select role
4. System sends email invite
5. New admin clicks link to set password
6. Account becomes active

### Admin Status Management
- **Active**: Can login and use system
- **Suspended**: Cannot login
- **Deleted**: Soft deleted, cannot login

## Dashboard Features

### Statistics
- Total Revenue (UGX format)
- Total Orders
- New Customers
- Products Sold
- Total Sellers

### Charts
- Sales trends (daily/weekly/monthly)
- Revenue charts with Chart.js

### Reset System
- Reset any metric to zero
- Keeps historical data
- Requires reason for reset
- Rate limited (3 resets per 15 minutes)

### Recent Activity
- New orders
- New user registrations
- Real-time updates

### Top Products
- Best selling products
- Product images
- Sales quantities

## File Structure

### Controllers
- `/controllers/auth/adminController.js` - Login/auth
- `/controllers/auth/adminInviteController.js` - Invite system
- `/controllers/admin/adminManagementController.js` - Admin CRUD
- `/controllers/admin/dashboardController.js` - Dashboard data

### Routes
- `/routes/api/v1/auth/admin.js` - Auth endpoints
- `/routes/api/v1/admin/invite.js` - Invite endpoints
- `/routes/api/v1/admin/management.js` - Admin management
- `/routes/api/v1/admin/dashboard.js` - Dashboard API

### Frontend
- `/public/admin/login.html` - Login page
- `/public/admin/superadmin.html` - Super admin dashboard
- `/public/admin/financeadmin.html` - Finance dashboard
- `/public/admin/admin-management.js` - Admin management JS
- `/public/admin/dashboard-enhanced.js` - Dashboard JS

### Middleware
- `/middleware/auth/adminAuth.js` - JWT verification
- `/middleware/rateLimit.js` - Rate limiting

## API Endpoints

### Authentication
```
POST /api/v1/auth/admin/login - Admin login
POST /api/v1/auth/admin/logout - Admin logout
GET /api/v1/auth/admin/verify - Verify token
```

### Admin Management
```
GET /api/v1/admin/management/current - Get current admin
GET /api/v1/admin/management/all - Get all admins
GET /api/v1/admin/management/active - Get active admins
GET /api/v1/admin/management/suspended - Get suspended admins
PUT /api/v1/admin/management/:id/status - Update admin status
```

### Admin Invites
```
POST /api/v1/admin/invite/send - Send invite
POST /api/v1/admin/invite/accept - Accept invite
GET /api/v1/admin/invite/verify/:token - Verify invite token
```

### Dashboard
```
GET /api/v1/admin/dashboard/stats - Dashboard statistics
GET /api/v1/admin/dashboard/sales-chart - Sales chart data
GET /api/v1/admin/dashboard/activity - Recent activity
GET /api/v1/admin/dashboard/top-products - Top products
POST /api/v1/admin/dashboard/reset-metric - Reset metric
```

## Security Features

### Rate Limiting
- Dashboard: 30 requests/minute
- Reset: 3 requests/15 minutes
- Login: 5 attempts/15 minutes

### JWT Tokens
- 24 hour expiry
- Contains admin ID and role
- Verified on each request

### Password Security
- bcrypt hashing
- Strong password requirements

### MFA Support
- TOTP (Google Authenticator)
- Can be enabled/disabled
- Secret: `JY4S6V3JHB4TUYTLLB5VQVJTIAQSQTR2KFXCKUL5OIZFC4CHIVKA`

## Environment Variables
```
SUPER_ADMIN_EMAIL=ofwonoalex256@gmail.com
SUPER_ADMIN_PASSWORD=alexkochens274!FPsAdmin
JWT_SECRET=your-jwt-secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASS=your-password
```

## Common Issues

### Port 3000 in use
```bash
lsof -ti:3000 | xargs kill -9
```

### Database connection
- Check DATABASE_URL in .env
- Run migrations: `npx knex migrate:latest`

### Missing tables
- Dashboard returns empty data if tables missing
- No crashes, graceful fallback

## Development

### Start Server
```bash
npm run dev
```

### Access Points
- Admin Login: `http://localhost:3000/admin/login.html`
- Super Admin: `http://localhost:3000/admin/superadmin.html`
- API Health: `http://localhost:3000/health`

### Testing
- Use super admin credentials to login
- Create test admins via invite system
- Check dashboard functionality
- Test role-based access
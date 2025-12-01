# FactoryPrice API Endpoints

## Main Application Routes
- `GET /` - Main homepage
- `GET /login` - User login page
- `GET /register` - User registration page

## User Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

## Admin Authentication
- `GET /admin` - Admin login page
- `GET /admin/login` - Admin login page
- `POST /api/admin/login` - Admin login endpoint
- `GET /admin/superadmin` - SuperAdmin dashboard

## Admin Management (SuperAdmin only)
- `GET /api/v1/admin/management` - Get all admins
- `GET /api/v1/admin/management/active` - Get active admins
- `GET /api/v1/admin/management/suspended` - Get suspended admins
- `GET /api/v1/admin/management/me` - Get current admin info
- `PATCH /api/v1/admin/management/:adminId/status` - Update admin status
- `POST /api/v1/admin/invites/create` - Create new admin

## User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/orders` - Get user orders

## Admin Dashboard
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/dashboard/activity` - Recent activity
- `GET /api/admin/dashboard/sales-chart` - Sales chart data

## Health Check
- `GET /health` - Server health status
# FactoryPrice Enterprise E-commerce Application

## Overview

FactoryPrice is a comprehensive enterprise-grade e-commerce platform built with maximum security, authentication, and administrative control. The application features a multi-layered security architecture, role-based admin system, and encrypted data handling.

## Current Implementation Status

### Fully Implemented Features

#### 1. Enterprise Security System

- Advanced Rate Limiting: Database-backed rate limiting with configurable limits per endpoint
- JWT Authentication: Secure access and refresh token system with configurable expiry
- CSRF Protection: Double-submit cookie pattern with HMAC validation
- Input Sanitization: Comprehensive protection against XSS, SQL injection, and NoSQL injection
- Data Encryption: AES-256-GCM encryption for sensitive user data (emails, addresses, phone numbers)
- Device Fingerprinting: SHA-256 hashed device identification for security monitoring
- Audit Logging: Complete security event tracking with IP addresses and user agents
- Email Verification: Secure 6-digit code verification with attempt limiting

#### 2. Multi-Role Admin System

- Role Hierarchy:
  - Super Admin: Full system access, can manage all admins
  - Finance Admin: Financial dashboard and reporting
  - Product Admin: Product management capabilities
  - Support Admin: Customer support tools
- Admin Invitation System: Secure email-based admin onboarding
- Admin Authentication: Separate JWT tokens for admin access
- Role-Based Access Control: Granular permissions per admin role
- Admin Management: CRUD operations for admin accounts
- Dashboard Analytics: Revenue, orders, customers, and sales metrics

#### 3. Database Architecture

- User Tables: Encrypted user data with device tracking
- Admin Tables: Multi-role admin system with audit trails
- Security Tables: Rate limiting, audit logs, refresh tokens
- E-commerce Tables: Products, orders, categories (partially implemented)
- Migration System: Knex.js migrations for PostgreSQL/SQLite

#### 4. API Security

- Helmet.js: Comprehensive HTTP security headers
- CORS Configuration: Smart origin validation with Railway deployment support
- Request Logging: Security-focused request monitoring
- Error Handling: Secure error responses without data leakage

### Fully Implemented Features

#### 1. Complete User Authentication System

- **Secure Registration Flow**:

  - Step 1: Frontend sends registration data, backend validates only (no storage)
  - Step 2: Backend creates temporary token (20 minutes expiry)
  - Step 3: Backend sends 6-digit OTP to email (hashed storage)
  - Step 4: User enters OTP, backend verifies
  - Step 5: Only then backend stores user in database
  - Step 6: Generates JWT tokens and HTTP-only cookies

- **Login/Logout**: Full authentication with device fingerprinting and session management
- **Password Security**: bcrypt hashing (minimum 5 characters, no complexity requirements)
- **Forgot Password**: Secure OTP-based password reset with token invalidation
- **Multi-Device Sessions**: Each device gets unique tokens with revocation capability
- **Account Management**: Status tracking, security monitoring, and audit logging

#### 2. User Access Control

- **Before Login**: Browse products, search, filter, add to localStorage cart, view details
- **After Login**: Full checkout, save addresses, manage profile, wishlist, order history, saved cards

#### 3. E-commerce Foundation

- Product Models: Database schema for products and categories
- Order Models: Order and order item structures
- Cart System: Basic cart model (localStorage vs database sync planned)
- Review System: Review and rating models

### Not Yet Implemented

- Payment Processing: Stripe/PayPal integration
- Product Management UI: Admin interface for product CRUD
- Order Fulfillment: Order processing and shipping
- Customer Dashboard: User account management interface
- Search and Filtering: Product search functionality
- Inventory Management: Stock tracking system

## Architecture

### Backend Structure

```
backend/src/ (Advanced Security Implementation)
├── server.js              # Main server with comprehensive security
├── middleware/
│   ├── advancedRateLimit.js   # Database-backed rate limiting
│   ├── auth.js                # JWT authentication
│   ├── csrfProtection.js      # CSRF token validation
│   ├── inputSanitizer.js      # XSS/SQL injection protection
│   └── validation.js          # Request validation
├── services/
│   └── authService.js         # Complete auth service
├── utils/
│   ├── encryption.js          # AES-256-GCM encryption
│   └── deviceFingerprint.js   # Device identification
└── controllers/
    └── authController.js      # User authentication

controllers/ (Admin System)
├── auth/
│   ├── adminController.js     # Admin authentication
│   ├── adminInviteController.js # Admin invitation system
│   └── userAuthController.js  # User auth (partial)
└── admin/
    ├── dashboardController.js # Dashboard analytics
    └── adminManagementController.js # Admin CRUD

models/ (Database Models)
├── user.js           # User model with encryption
├── auditLog.js       # Security audit logging
├── product.js        # Product model (empty)
└── admin-related models

middleware/ (Security Middleware)
├── auth/             # JWT verification & role checking
├── security/         # Rate limiting & input sanitization
└── audit/            # Request/response logging

db/migrations/ (Database Schema)
├── Admin tables with roles
├── User tables with encryption
├── Audit and security tables
└── E-commerce tables (partial)
```

### Security Layers

1. Network Level: Helmet.js headers, CORS, HSTS
2. Application Level: Rate limiting, input validation, CSRF protection
3. Data Level: AES-256-GCM encryption, bcrypt hashing
4. Authentication Level: JWT tokens, device fingerprinting, MFA support
5. Authorization Level: Role-based access control, audit logging
6. Monitoring Level: Security event logging, IP blocking

## Security Features

### Authentication & Authorization

- JWT Access Tokens: 15-minute expiry with automatic refresh
- JWT Refresh Tokens: 30-day expiry with device binding
- Admin Roles: Hierarchical role system with granular permissions
- Session Management: Secure logout and token revocation
- MFA Support: TOTP integration ready for admin accounts

### Data Protection

- Encryption at Rest: All sensitive data encrypted using AES-256-GCM
- Password Hashing: bcrypt with 12 rounds minimum
- Secure Indexing: SHA-256 hashes for searchable encrypted fields
- Audit Trails: Complete logging of all security events

### Attack Prevention

- Rate Limiting: Configurable limits per endpoint type
- Brute Force Protection: Account locking after failed attempts
- SQL Injection Prevention: Parameterized queries and input sanitization
- XSS Protection: HTML encoding and script tag removal
- CSRF Protection: Token-based validation for state-changing operations

### Monitoring & Response

- Security Logging: All authentication attempts and failures
- IP Blocking: Automatic blocking for suspicious activity
- Device Tracking: Monitor login patterns and anomalies
- Admin Audit: Complete admin action logging

## Quick Start

### Prerequisites

- Node.js 16+
- PostgreSQL or SQLite
- Redis (for advanced rate limiting)

### Installation

1. Clone and Install:

```bash
git clone <repository>
cd factoryprice-enterprise-ecommerce
npm install
cd backend && npm install
```

2. Environment Setup:

```bash
cp .env.example .env
# Configure database, JWT secrets, encryption key
```

3. Database Setup:

```bash
# Run migrations
npx knex migrate:latest

# Run seeders (if available)
npx knex seed:run
```

4. Start Server:

```bash
npm run dev
```

### Admin Access

- URL: http://localhost:3000/admin/login.html
- Super Admin Email: ofwonoalex256@gmail.com
- Super Admin Password: alexkochens274!FPsAdmin

## API Endpoints

### Authentication (Fully Implemented)

```
POST /api/auth/pre-register      # Step 1-3: Validate and send OTP (no storage)
POST /api/auth/complete-registration # Step 4-6: Verify OTP and create account
POST /api/auth/login            # User login with device fingerprinting
POST /api/auth/logout           # Secure logout with token revocation
POST /api/auth/forgot-password  # Send password reset OTP
POST /api/auth/reset-password   # Reset password with OTP
POST /api/auth/verify-email     # Legacy email verification
POST /api/auth/resend-verification # Resend verification code
```

### Admin System (Fully Implemented)

```
POST /api/v1/auth/admin/login   # Admin authentication
POST /api/v1/auth/admin/logout  # Admin logout
GET  /api/v1/admin/management/all # List all admins
POST /api/v1/admin/invite/send  # Send admin invitation
GET  /api/v1/admin/dashboard/stats # Dashboard statistics
```

### Security Monitoring

```
GET  /health                   # Server health check
GET  /api                      # API information and CORS status
```

## Configuration

### Environment Variables

```env
# Server
NODE_ENV=development
PORT=3000

# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/factoryprice

# Security
ENCRYPTION_KEY=your-32-character-encryption-key
JWT_SECRET=your-jwt-access-token-secret
JWT_REFRESH_SECRET=your-jwt-refresh-token-secret
JWT_ADMIN_SECRET=your-admin-jwt-secret

# Email (for verification)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Admin Setup
SUPERADMIN_EMAIL=admin@factoryprice.com
SUPERADMIN_PASSWORD=SecurePass123!
```

### Security Settings

- Rate Limits: 5 auth attempts/15min, 10 register attempts/15min
- JWT Expiry: Access tokens 15min, refresh tokens 30 days
- Password Requirements: Minimum 5 characters (no complexity requirements)
- Encryption: AES-256-GCM with PBKDF2 key derivation
- Audit Retention: Security logs retained for compliance

## Dashboard Features

### Analytics

- Revenue Tracking: Total and period-based revenue in UGX
- Order Metrics: Total orders, conversion rates
- Customer Growth: New registrations and active users
- Product Performance: Top-selling products and categories

### Admin Management

- Role Assignment: Invite admins with specific roles
- Status Control: Activate, suspend, or remove admin accounts
- Activity Monitoring: Track admin actions and login history
- Permission Management: Granular access control per role

### Security Monitoring

- Failed Login Tracking: Monitor brute force attempts
- IP Analysis: Geographic and behavioral analysis
- Device Monitoring: Track login devices and patterns
- Audit Reports: Comprehensive security event logs

## Implementation Status Details

### Completed Components

- Enterprise-grade security middleware
- Multi-role admin authentication system
- Database encryption and security
- Comprehensive audit logging
- Rate limiting and attack prevention
- Admin invitation and onboarding
- Dashboard analytics framework
- Email verification system
- Device fingerprinting

### In Progress

- User authentication frontend integration
- Product management system
- Order processing workflow
- Payment gateway integration

### Planned

- Advanced search and filtering
- Inventory management
- Customer support ticketing
- Advanced analytics and reporting
- Mobile app API
- Multi-language support

## Security Best Practices Implemented

1. Defense in Depth: Multiple security layers from network to data
2. Zero Trust: Every request authenticated and authorized
3. Data Minimization: Only necessary data collected and stored
4. Encryption Everywhere: Data encrypted in transit and at rest
5. Audit Everything: Complete logging for compliance and monitoring
6. Fail Safe: Secure defaults with graceful error handling
7. Regular Updates: Dependencies kept current for security patches

## Support & Documentation

- Admin System Docs: docs/ADMIN_SYSTEM.md
- Quick Start Guide: docs/QUICK_START.md
- API Documentation: docs/api/ (partially complete)
- Database Schema: docs/architecture/database-schema.md
- Security Policy: docs/api/security/security-policy.md

## Contributing

This is an enterprise application with maximum security requirements. All contributions must:

1. Maintain security standards
2. Include comprehensive testing
3. Update documentation
4. Follow the established architecture

## License

Enterprise License - All rights reserved.

---

FactoryPrice Enterprise E-commerce Application
Built with maximum security, scalability, and enterprise-grade features.

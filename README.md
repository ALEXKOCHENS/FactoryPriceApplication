# FactoryPrice E-commerce Application

## What This Application Does

FactoryPrice is a secure, enterprise-grade e-commerce platform with the following capabilities:

### For Customers (Users)

- **Browse Products**: View product catalog with search and filtering
- **User Registration**: Secure signup with email verification
- **Shopping Cart**: Add/remove items (stored locally when not logged in)
- **Secure Checkout**: Complete purchases with payment processing (ready for integration)
- **Account Management**: Profile, addresses, order history, wishlist
- **Multi-device Sync**: Cart and preferences sync across devices

### For Administrators

- **Admin Dashboard**: Revenue tracking, order management, user analytics
- **Multi-role System**: Super Admin, Finance Admin, Product Admin, Support Admin
- **User Management**: View and manage all users and orders
- **Security Monitoring**: Audit logs, failed login tracking, IP monitoring
- **Content Management**: Product listings, categories, promotions

### Security Features

- Enterprise-grade security with encrypted data
- Rate limiting and brute force protection
- Device fingerprinting and session management
- Comprehensive audit logging
- CSRF protection and input validation

## Current Status

### ✅ Fully Working Features

- User registration and login system
- Email verification with OTP codes
- Admin authentication and role management
- Product browsing and search
- Shopping cart functionality
- Responsive web interface
- Database with encrypted user data
- Security middleware and audit logging

### 🔄 Ready for Integration

- Payment processing (Stripe/PayPal ready)
- Email service (SMTP configuration needed)
- File uploads for product images
- Advanced analytics and reporting

### 📋 Still To Do

- Product management interface
- Order fulfillment system
- Customer support ticketing
- Inventory management

## What You Need To Provide

### 1. Database Setup

```bash
# PostgreSQL or SQLite database
# The app will create all necessary tables automatically
```

### 2. Environment Variables

Create a `.env` file in the backend directory with:

```env
# Database
DATABASE_URL=postgresql://username:password@localhost:5432/factoryprice
# OR for SQLite:
# DATABASE_URL=sqlite://./factoryprice.db

# Security (generate random strings)
ENCRYPTION_KEY=your-32-character-encryption-key-here
JWT_SECRET=your-jwt-secret-here
JWT_REFRESH_SECRET=your-jwt-refresh-secret-here
JWT_ADMIN_SECRET=your-admin-secret-here

# Email Service (for user verification)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Admin Setup
SUPERADMIN_EMAIL=admin@yourdomain.com
SUPERADMIN_PASSWORD=secure-admin-password
```

### 3. Email Service

- Gmail, Outlook, or any SMTP provider
- App password (for Gmail) or API key
- Domain email address for professional appearance

### 4. Domain & Hosting

- Domain name for the website
- SSL certificate (Let's Encrypt or paid)
- Web server (Heroku, DigitalOcean, AWS, etc.)
- CDN for static files (optional but recommended)

### 5. Payment Processing

- Stripe or PayPal account
- API keys for payment processing
- Business banking setup

## Quick Setup Guide

### 1. Install Dependencies

```bash
npm install
cd backend && npm install
```

### 2. Configure Environment

```bash
cd backend
cp .env.example .env
# Edit .env with your settings
```

### 3. Setup Database

```bash
# Run migrations
npx knex migrate:latest

# Optional: Run seed data
npx knex seed:run
```

### 4. Start the Application

```bash
npm run dev
```

### 5. Access the Application

- Main site: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin/login.html`

## First Time Admin Setup

1. Go to `/admin/login.html`
2. Login with the super admin credentials from your `.env` file
3. Create additional admin accounts via the "Admin Management" section
4. Configure email settings and other preferences

## Deployment

### Railway Deployment (Recommended)

1. **Connect to Railway**:

   - Push your code to GitHub
   - Connect your GitHub repository to Railway
   - Railway will automatically detect the `railway.json` and `nixpacks.toml` configuration

2. **Environment Variables in Railway**:
   Set these as Railway environment variables (not build args):

   ```
   DATABASE_URL=postgresql://... (Railway provides this)
   ENCRYPTION_KEY=your-32-character-key
   JWT_SECRET=your-jwt-secret
   JWT_REFRESH_SECRET=your-refresh-secret
   JWT_ADMIN_SECRET=your-admin-secret
   SESSION_SECRET=your-session-secret
   CSRF_SECRET=your-csrf-secret
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   SUPERADMIN_EMAIL=admin@yourdomain.com
   SUPERADMIN_PASSWORD=secure-admin-password
   ```

3. **Database Setup**:

   - Railway provides PostgreSQL automatically
   - The app runs migrations on startup
   - No manual database setup required

4. **Domain Configuration**:
   - Add your custom domain in Railway dashboard
   - Railway provides SSL certificates automatically

### Manual Deployment

For other platforms (Heroku, DigitalOcean, AWS):

1. **Build the application**:

   ```bash
   npm ci
   cd backend && npm ci
   ```

2. **Set environment variables** as shown above

3. **Start the application**:
   ```bash
   cd backend && npm start
   ```

## Deployment Checklist

### Before Going Live

- [ ] Set `NODE_ENV=production` in environment
- [ ] Configure production database
- [ ] Set up SSL certificate
- [ ] Configure domain DNS
- [ ] Set up email service
- [ ] Configure payment processing
- [ ] Test all user flows
- [ ] Set up monitoring and backups

### Production Environment Variables

```env
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://prod-db-url
ENCRYPTION_KEY=strong-production-key
# ... all other production values
```

## Support & Maintenance

### Regular Tasks

- Monitor server logs for security issues
- Backup database regularly
- Update dependencies for security patches
- Monitor payment processing
- Review admin access logs

### Common Issues

- Email not sending: Check SMTP settings
- Payments failing: Verify payment provider configuration
- Slow loading: Check database performance
- Security alerts: Review audit logs immediately

## Business Benefits

- **Secure Platform**: Enterprise-grade security protects customer data
- **Scalable Architecture**: Built to handle growing user base
- **Multi-role Admin**: Efficient team management
- **Audit Compliance**: Complete transaction and access logging
- **Mobile Ready**: Responsive design works on all devices
- **Payment Ready**: Easy integration with major payment providers

---

**FactoryPrice** - Your complete e-commerce solution with maximum security and scalability.

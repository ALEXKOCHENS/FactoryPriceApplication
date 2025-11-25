# FactoryPrice Enterprise E-commerce Authentication System

## Overview
This is a comprehensive user registration and authentication system with enterprise-grade security features for the FactoryPrice e-commerce platform.

## Features

### Security Features
- **Data Encryption**: Sensitive data (email, phone, addresses) encrypted in database
- **Password Security**: bcrypt hashing with configurable rounds
- **Device Fingerprinting**: Track and monitor user devices
- **Rate Limiting**: Prevent brute force attacks
- **JWT Tokens**: Secure access and refresh token system
- **Audit Logging**: Complete security event tracking
- **Email Verification**: Required before account activation

### User Flow
1. **Public Access** (No Account Required):
   - Browse products and categories
   - View promotions and deals
   - Add items to temporary cart
   - View seller pages (read-only)
   - Access policies and support

2. **Account Creation**:
   - Registration with email verification
   - Strong password requirements
   - Device fingerprinting for security
   - Profile completion requirements

3. **Authenticated Access**:
   - Checkout and payments
   - Address management
   - Order tracking
   - Wishlist management
   - Reviews and ratings
   - Customer support tickets

### Database Schema
- **users**: Main user table with encrypted sensitive data
- **user_devices**: Device tracking for security
- **user_addresses**: Encrypted address storage
- **user_security_logs**: Comprehensive audit trail
- **user_refresh_tokens**: JWT refresh token management
- **email_verification_codes**: Email verification system
- **rate_limits**: API rate limiting

## Installation

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. Set up database:
   ```bash
   # Run the SQL migration file
   mysql -u root -p < ../database/migrations/001_create_users_tables.sql
   ```

5. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
The frontend files are ready to use. Simply serve them with a web server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

## Configuration

### Environment Variables
- `NODE_ENV`: Environment (development/production)
- `PORT`: Server port (default: 3000)
- `DB_*`: Database configuration
- `ENCRYPTION_KEY`: 32-character encryption key
- `JWT_SECRET`: JWT signing secret
- `JWT_REFRESH_SECRET`: Refresh token secret
- `SMTP_*`: Email configuration
- `BCRYPT_ROUNDS`: Password hashing rounds (default: 12)

### Security Settings
- Password requirements: 8+ characters, uppercase, lowercase, number, special character
- Rate limiting: 5 attempts per 15 minutes for sensitive endpoints
- JWT access token: 15 minutes expiry
- JWT refresh token: 30 days expiry
- Email verification: 24 hours expiry

## File Structure

```
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   └── authController.js
│   │   ├── middleware/
│   │   │   ├── rateLimiter.js
│   │   │   └── validation.js
│   │   ├── routes/
│   │   │   └── auth.js
│   │   ├── services/
│   │   │   └── authService.js
│   │   ├── utils/
│   │   │   ├── encryption.js
│   │   │   └── deviceFingerprint.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
├── database/
│   └── migrations/
│       └── 001_create_users_tables.sql
├── public/
│   ├── assets/
│   │   └── js/
│   │       ├── auth.js
│   │       ├── login.js
│   │       ├── register.js
│   │       └── verify-email.js
│   ├── login.html
│   ├── register.html
│   ├── verify-email.html
│   └── useracc.html
└── README.md
```

## Security Considerations

### Production Deployment
1. Use HTTPS for all communications
2. Set secure environment variables
3. Configure proper CORS origins
4. Enable database SSL connections
5. Set up proper logging and monitoring
6. Configure email service (remove verification code from API response)
7. Set up proper backup and recovery procedures

### Data Protection
- All sensitive data is encrypted at rest
- Passwords are hashed with bcrypt
- Device fingerprinting for fraud detection
- Comprehensive audit logging
- Rate limiting on all sensitive endpoints

## User Account Reset
All user account information has been reset to empty state:
- No default user data
- Empty payment methods
- No saved addresses
- Clean authentication state

Users must register and complete their profiles to access full functionality.

## Support
For technical support or questions about the authentication system, please refer to the code documentation or contact the development team.
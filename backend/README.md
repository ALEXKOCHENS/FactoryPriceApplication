# FactoryPrice Backend API

Enterprise-grade authentication and user management system built with Node.js, Express, and PostgreSQL.

## Quick Start

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your configuration

# Start development server
npm run dev
```

Server runs on: `http://localhost:3001`

## Database Setup

### Railway PostgreSQL
```bash
# Database credentials in .env:
DATABASE_URL=postgresql://postgres:wAfMsCLlWalxWUztIBJhhtLxzgfVlgkP@switchback.proxy.rlwy.net:55772/railway
DB_HOST=switchback.proxy.rlwy.net
DB_PORT=55772
DB_USER=postgres
DB_PASSWORD=wAfMsCLlWalxWUztIBJhhtLxzgfVlgkP
DB_NAME=railway
```

### Create Tables
```bash
node setup-simple.js
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login  
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/logout` - User logout

### System
- `GET /` - API information
- `GET /health` - Health check

## Security Features

- **Data Encryption**: Sensitive data encrypted in database
- **Password Security**: bcrypt hashing (12 rounds)
- **JWT Tokens**: Access and refresh token system
- **Rate Limiting**: Prevents brute force attacks
- **Device Fingerprinting**: Track user devices
- **CSRF Protection**: Cross-site request forgery protection
- **Input Sanitization**: XSS prevention
- **Audit Logging**: Security event tracking

## Database Schema

### Core Tables
- `users` - User accounts with encrypted data
- `user_devices` - Device tracking for security
- `email_verification_codes` - Email verification system
- `user_security_logs` - Audit trail
- `user_refresh_tokens` - JWT refresh tokens
- `rate_limits` - API rate limiting

## Environment Variables

### Required
```env
PORT=3001
NODE_ENV=development
DATABASE_URL=postgresql://...
JWT_SECRET=your-jwt-secret
ENCRYPTION_KEY=your-32-char-key
BCRYPT_ROUNDS=12
```

### Optional
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASS=your-password
```

## Development

### Test Database Connection
```bash
node test-railway-db.js
```

### Project Structure
```
backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   ├── advancedRateLimit.js
│   │   ├── auth.js
│   │   ├── csrfProtection.js
│   │   ├── inputSanitizer.js
│   │   └── validation.js
│   ├── routes/
│   │   └── auth.js
│   ├── services/
│   │   └── authService.js
│   ├── utils/
│   │   ├── encryption.js
│   │   └── deviceFingerprint.js
│   └── server.js
├── package.json
└── .env
```

## Production Deployment

1. Set `NODE_ENV=production`
2. Configure HTTPS
3. Update CORS origins
4. Set secure environment variables
5. Enable database SSL

## Troubleshooting

### Database Connection Issues
```bash
# Test connection
node test-railway-db.js

# Check credentials in .env
# Verify Railway database is running
```

### Port Conflicts
```bash
# Kill processes on port
lsof -ti:3001 | xargs kill -9

# Change port in .env
PORT=3002
```

## Security Notes

- All sensitive data encrypted at rest
- Passwords hashed with bcrypt
- JWT tokens expire in 15 minutes
- Refresh tokens expire in 30 days
- Rate limiting: 10 login attempts per minute
- Device fingerprinting for fraud detection
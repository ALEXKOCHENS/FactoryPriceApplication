# Security Audit & Codebase Survey

## 1. Implementation Overview

### Architecture
-   **Backend**: Node.js with Express.
-   **Database**: PostgreSQL, managed via `knex` (migrations/seeds) and `pg` (raw queries).
-   **Authentication**: JWT-based (Access + Refresh tokens).
-   **Structure**:
    -   `src/app.js`: Main Express app setup.
    -   `src/config`: Configuration (Environment, Database, Security).
    -   `controllers`: Request handlers.
    -   `routes`: API route definitions.
    -   `middleware`: Auth, Logging, Security.

### Key Components
-   **Entry Point**: `server.js` initializes the app and database connection.
-   **Auth**: `controllers/auth/userAuthController.js` handles login/registration.
-   **Security Config**: `src/config/security.js` defines Helmet, CORS, and Rate Limiting policies.

## 2. Key Risks & Vulnerabilities

### 🚨 Critical Issues

1.  **Empty Security Middleware**:
    -   The following files exist but are **empty**, meaning any intended protection is missing:
        -   `middleware/security/sanitizeInput.js` (No input sanitization!)
        -   `middleware/security/xssProtection.js`
        -   `middleware/security/helmet.js`
        -   `middleware/security/cors.js`
        -   `middleware/auth/passwordPolicy.js`
        -   `middleware/auth/sessionManagement.js`
    -   *Note*: `src/app.js` uses `xss-clean` and `helmet` from `src/config/security.js`, so some protection exists, but the empty files in `middleware` suggest incomplete implementation or dead code that might mislead developers.

2.  **Database Connection Management**:
    -   **Issue**: `controllers/auth/userAuthController.js` creates a *new* `pg.Client` and calls `.connect()` at the top level.
    -   **Risk**: This creates a single, fragile connection. If it drops, the auth system fails. It does not use the connection pool configured in `knex`. It also leaks connections if not handled properly.
    -   **Recommendation**: Use the `knex` instance (exported from `src/config/database.js`) for all queries.

3.  **SSL Configuration**:
    -   **Issue**: `knexfile.js` has `ssl: { rejectUnauthorized: false }`.
    -   **Risk**: This allows Man-in-the-Middle (MitM) attacks between the application and the database.
    -   **Recommendation**: In production, this should be `true` (with proper CA certificates) or handled by the platform's private network.

### ⚠️ Moderate Risks

4.  **Stateless Refresh Tokens**:
    -   **Issue**: Refresh tokens are signed but not tracked in the database (based on `userAuthController.js`).
    -   **Risk**: If a refresh token is stolen, it cannot be revoked until it expires (7 days).
    -   **Recommendation**: Store refresh token hashes in the database and validate them on use.

5.  **Hardcoded Roles**:
    -   **Issue**: `userAuthController.js` hardcodes role as `'customer'`.
    -   **Risk**: Inflexible.

6.  **CSP Configuration**:
    -   **Issue**: `src/config/security.js` allows `'unsafe-inline'` for scripts and styles.
    -   **Risk**: Reduces the effectiveness of Content Security Policy against XSS.

## 3. Configuration Issues

-   **Environment Variables**: `.env.example` suggests `RATE_LIMIT_MAX_REQUESTS=5` for a 15-minute window. This is extremely strict for a production e-commerce site and will likely block legitimate users.
-   **Mixed Database Access**: The codebase mixes `knex` (query builder) and raw `pg` client usage. This leads to inconsistent connection handling and makes transaction management difficult.

## 4. Recommendations

1.  **Fix Database Access**: Refactor `userAuthController.js` to use `knex` instead of `pg.Client`.
2.  **Implement Missing Middleware**: Populate `sanitizeInput.js` or remove the file if `xss-clean` in `app.js` is sufficient. Clean up empty files.
3.  **Secure Database Connection**: Review `ssl` settings for production.
4.  **Revocable Sessions**: Implement a mechanism to revoke refresh tokens.
5.  **Review Rate Limits**: Adjust rate limits to be more realistic for user traffic.

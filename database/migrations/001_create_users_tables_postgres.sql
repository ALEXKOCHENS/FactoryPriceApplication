-- Users table with encrypted sensitive data
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email_encrypted TEXT NOT NULL,
    email_hash VARCHAR(255) UNIQUE NOT NULL,
    email_verified BOOLEAN DEFAULT FALSE,
    phone_encrypted TEXT,
    phone_hash VARCHAR(255),
    phone_verified BOOLEAN DEFAULT FALSE,
    password_hash VARCHAR(255) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'locked', 'disabled')),
    profile_completed BOOLEAN DEFAULT FALSE,
    date_of_birth DATE NULL,
    fraud_threshold DECIMAL(10,2) DEFAULT 300.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_email_hash ON users(email_hash);
CREATE INDEX IF NOT EXISTS idx_phone_hash ON users(phone_hash);
CREATE INDEX IF NOT EXISTS idx_status ON users(status);

-- User devices for security tracking
CREATE TABLE IF NOT EXISTS user_devices (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    device_fingerprint VARCHAR(255) NOT NULL,
    ip_address VARCHAR(45) NOT NULL,
    user_agent TEXT,
    last_login TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_trusted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE (user_id, device_fingerprint)
);

CREATE INDEX IF NOT EXISTS idx_user_device ON user_devices(user_id, device_fingerprint);

-- User addresses with encryption
CREATE TABLE IF NOT EXISTS user_addresses (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    address_line_encrypted TEXT NOT NULL,
    city_encrypted TEXT NOT NULL,
    district VARCHAR(100) NOT NULL,
    region VARCHAR(50) NOT NULL,
    postal_code VARCHAR(20),
    country VARCHAR(2) DEFAULT 'UG',
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_user_addresses ON user_addresses(user_id);

-- Security logs for audit trail
CREATE TABLE IF NOT EXISTS user_security_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT,
    event_type VARCHAR(50) NOT NULL CHECK (event_type IN ('login', 'failed_login', 'password_change', 'device_added', 'email_verified', 'phone_verified', 'account_locked', 'suspicious_activity', 'registration')),
    ip_address VARCHAR(45),
    user_agent TEXT,
    device_fingerprint VARCHAR(255),
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_user_logs ON user_security_logs(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_event_type ON user_security_logs(event_type, created_at);

-- JWT refresh tokens
CREATE TABLE IF NOT EXISTS user_refresh_tokens (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    token_hash VARCHAR(255) NOT NULL,
    device_fingerprint VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    is_revoked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE (token_hash)
);

CREATE INDEX IF NOT EXISTS idx_user_tokens ON user_refresh_tokens(user_id, expires_at);
CREATE INDEX IF NOT EXISTS idx_device_tokens ON user_refresh_tokens(device_fingerprint, expires_at);

-- Email verification codes
CREATE TABLE IF NOT EXISTS email_verification_codes (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    code_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    attempts INT DEFAULT 0,
    is_used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_user_verification ON email_verification_codes(user_id, expires_at);

-- Rate limiting table
CREATE TABLE IF NOT EXISTS rate_limits (
    id BIGSERIAL PRIMARY KEY,
    identifier VARCHAR(255) NOT NULL,
    action VARCHAR(100) NOT NULL,
    attempts INT DEFAULT 1,
    window_start TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (identifier, action)
);

CREATE INDEX IF NOT EXISTS idx_rate_limit_window ON rate_limits(identifier, action, window_start);

-- Admin audit logs for tracking all admin actions
CREATE TABLE IF NOT EXISTS admin_audit_logs (
    id BIGSERIAL PRIMARY KEY,
    admin_id BIGINT NOT NULL,
    action_type VARCHAR(100) NOT NULL,
    old_data JSONB,
    new_data JSONB,
    ip_address VARCHAR(45),
    user_agent TEXT,
    device_fingerprint VARCHAR(255),
    resource_type VARCHAR(50),
    resource_id VARCHAR(50),
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_admin_audit ON admin_audit_logs(admin_id, created_at);
CREATE INDEX IF NOT EXISTS idx_action_type ON admin_audit_logs(action_type, created_at);
CREATE INDEX IF NOT EXISTS idx_resource ON admin_audit_logs(resource_type, resource_id);

-- Security audit logs for tracking security events
CREATE TABLE IF NOT EXISTS security_audit_logs (
    id BIGSERIAL PRIMARY KEY,
    event_type VARCHAR(100) NOT NULL,
    user_id BIGINT,
    admin_id BIGINT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    device_fingerprint VARCHAR(255),
    severity VARCHAR(20) DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
    description TEXT,
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_security_event ON security_audit_logs(event_type, created_at);
CREATE INDEX IF NOT EXISTS idx_severity ON security_audit_logs(severity, created_at);
CREATE INDEX IF NOT EXISTS idx_user_security ON security_audit_logs(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_admin_security ON security_audit_logs(admin_id, created_at);

-- Token blacklist for invalidated tokens
CREATE TABLE IF NOT EXISTS token_blacklist (
    id BIGSERIAL PRIMARY KEY,
    token_hash VARCHAR(255) NOT NULL,
    token_type VARCHAR(20) NOT NULL CHECK (token_type IN ('access', 'refresh', 'admin')),
    user_id BIGINT,
    admin_id BIGINT,
    reason VARCHAR(100),
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (token_hash)
);

CREATE INDEX IF NOT EXISTS idx_token_expiry ON token_blacklist(expires_at);
CREATE INDEX IF NOT EXISTS idx_user_tokens_bl ON token_blacklist(user_id, token_type);
CREATE INDEX IF NOT EXISTS idx_admin_tokens_bl ON token_blacklist(admin_id, token_type);

-- Temporary registrations for two-step registration process
CREATE TABLE IF NOT EXISTS temp_registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    temp_token_hash VARCHAR(255) NOT NULL,
    otp_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    device_fingerprint VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_temp_token ON temp_registrations(temp_token_hash);
CREATE INDEX IF NOT EXISTS idx_temp_email ON temp_registrations(email);
CREATE INDEX IF NOT EXISTS idx_temp_expires ON temp_registrations(expires_at);
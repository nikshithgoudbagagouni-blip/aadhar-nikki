-- PostgreSQL Schema for Aadhaar Intelligence Platform
-- Zero-Trust Architecture with Encrypted Data Storage

-- Users and Authentication
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'citizen', -- admin, analyst, citizen
    mfa_enabled BOOLEAN DEFAULT true,
    biometric_lock BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT true
);

-- Identity Tokens (never store plaintext Aadhaar)
CREATE TABLE IF NOT EXISTS identity_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    token_id VARCHAR(255) UNIQUE NOT NULL,
    service_id VARCHAR(255) NOT NULL,
    encrypted_token TEXT NOT NULL,
    device_fingerprint VARCHAR(255),
    permissions JSONB DEFAULT '[]'::jsonb,
    issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    is_revoked BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Access Logs (for audit trail)
CREATE TABLE IF NOT EXISTS access_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    token_id VARCHAR(255),
    service_id VARCHAR(255),
    action VARCHAR(255),
    endpoint VARCHAR(500),
    status VARCHAR(50),
    duration_ms INTEGER,
    device_fingerprint VARCHAR(255),
    ip_address VARCHAR(45),
    request_data JSONB,
    response_status_code INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Fraud Detection Alerts
CREATE TABLE IF NOT EXISTS fraud_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    alert_type VARCHAR(50) NOT NULL, -- frequency, geo, device, operator
    severity VARCHAR(20) NOT NULL, -- low, medium, high
    description TEXT,
    location JSONB, -- {lat, lon}
    device_fingerprint VARCHAR(255),
    action_taken VARCHAR(100), -- auto-lock, alert, block
    resolved BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Trend Analysis Data
CREATE TABLE IF NOT EXISTS trend_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    month VARCHAR(10),
    enrolments INTEGER,
    updates INTEGER,
    requests INTEGER,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Regional Analytics
CREATE TABLE IF NOT EXISTS regional_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    region VARCHAR(100),
    population INTEGER,
    enrolment_rate DECIMAL(5, 2),
    update_frequency INTEGER,
    adoption_rate DECIMAL(5, 2),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Demographic Analysis
CREATE TABLE IF NOT EXISTS demographic_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    age_group VARCHAR(20),
    male_count INTEGER,
    female_count INTEGER,
    others_count INTEGER,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Permissions
CREATE TABLE IF NOT EXISTS user_permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    service_id VARCHAR(255),
    permission_type VARCHAR(100), -- read, write, verify, delete
    granted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    granted_by UUID REFERENCES users(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Blockchain Ledger References
CREATE TABLE IF NOT EXISTS blockchain_ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    transaction_hash VARCHAR(255) UNIQUE NOT NULL,
    block_number BIGINT,
    transaction_type VARCHAR(100), -- address_update, phone_update, etc.
    update_details JSONB,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified BOOLEAN DEFAULT false,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Citizen Identity Vault
CREATE TABLE IF NOT EXISTS identity_vault (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    vault_data BYTEA, -- Encrypted data
    health_score INTEGER DEFAULT 100,
    last_access TIMESTAMP,
    access_count INTEGER DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Create Indexes for Performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_identity_tokens_user_id ON identity_tokens(user_id);
CREATE INDEX idx_identity_tokens_expires_at ON identity_tokens(expires_at);
CREATE INDEX idx_access_logs_user_id ON access_logs(user_id);
CREATE INDEX idx_access_logs_created_at ON access_logs(created_at);
CREATE INDEX idx_fraud_alerts_user_id ON fraud_alerts(user_id);
CREATE INDEX idx_fraud_alerts_severity ON fraud_alerts(severity);
CREATE INDEX idx_blockchain_ledger_user_id ON blockchain_ledger(user_id);

-- Create Views for Analytics
CREATE VIEW active_tokens AS
SELECT 
    it.id,
    it.user_id,
    it.service_id,
    it.issued_at,
    it.expires_at,
    (it.expires_at > CURRENT_TIMESTAMP) as is_valid
FROM identity_tokens it
WHERE it.is_active = true AND it.is_revoked = false;

CREATE VIEW fraud_risk_summary AS
SELECT 
    user_id,
    COUNT(*) as total_alerts,
    MAX(severity) as highest_severity,
    SUM(CASE WHEN resolved = false THEN 1 ELSE 0 END) as unresolved_count
FROM fraud_alerts
GROUP BY user_id;

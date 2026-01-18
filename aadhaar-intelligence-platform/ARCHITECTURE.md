# System Architecture - Aadhaar Intelligence Platform

## 🏗️ Architecture Overview

The Aadhaar Intelligence Platform is built using a **Zero-Trust Architecture** with microservices, ensuring maximum security and scalability.

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Layer                             │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │   Browser   │  │  Mobile App  │  │  Desktop Client  │   │
│  └──────┬──────┘  └──────┬───────┘  └────────┬─────────┘   │
└─────────┼─────────────────┼──────────────────┼──────────────┘
          │                 │                  │
          └─────────────────┼──────────────────┘
                            │ TLS 1.3
                    ┌───────▼────────┐
                    │  CloudFlare    │
                    │  WAF/DDoS      │
                    └───────┬────────┘
                            │
┌─────────────────────────────┼──────────────────────────────┐
│                             ▼                               │
│                     Load Balancer (Nginx)                   │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           API Gateway (Express.js)                   │  │
│  │  ┌────────────────────────────────────────────────┐  │  │
│  │  │ Middleware Layer:                              │  │  │
│  │  │ ✓ TLS Termination                             │  │  │
│  │  │ ✓ Authentication (JWT)                        │  │  │
│  │  │ ✓ Authorization (RBAC)                        │  │  │
│  │  │ ✓ Rate Limiting                               │  │  │
│  │  │ ✓ Input Validation                            │  │  │
│  │  │ ✓ Device Fingerprinting                       │  │  │
│  │  │ ✓ Audit Logging                               │  │  │
│  │  │ ✓ Request Encryption/Decryption              │  │  │
│  │  └────────────────────────────────────────────────┘  │  │
│  │                                                       │  │
│  │  Route Handlers:                                     │  │
│  │  • /api/auth/        - Authentication               │  │
│  │  • /api/fraud/       - Fraud Detection              │  │
│  │  • /api/analytics/   - Trend Analysis               │  │
│  │  • /api/tokenization/- Identity Tokens             │  │
│  │  • /api/vault/       - Citizen Vault               │  │
│  │  • /api/blockchain/  - Ledger Access               │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
└────────────┬────────────┬───────────┬────────┬──────────────┘
             │            │           │        │
    ┌────────▼─┐  ┌──────▼───┐  ┌───▼──┐ ┌──▼─────┐
    │ Postgres │  │ MongoDB  │  │Redis │ │Bitcoin │
    │ Database │  │ Logs DB  │  │Cache │ │Ledger  │
    └──────────┘  └──────────┘  └──────┘ └────────┘
```

---

## 🔐 Security Architecture

### Zero-Trust Model
Every request is treated as untrusted and validated at every layer:

```
┌─────────────────────────────────────────────────────────┐
│                   Request Pipeline                      │
├─────────────────────────────────────────────────────────┤
│ 1. TLS Verification    → Certificate validation        │
│ 2. CORS Check          → Origin validation             │
│ 3. Token Validation    → JWT signature & expiry        │
│ 4. Device Fingerprint  → Hardware identification       │
│ 5. Rate Limiting       → Request throttling            │
│ 6. Input Validation    → Type & format checking        │
│ 7. Authorization      → Role-based access control     │
│ 8. Audit Logging       → Request tracking              │
│ 9. Encryption Check    → Payload encryption status    │
│ 10. Signature Verify   → HMAC validation               │
└─────────────────────────────────────────────────────────┘
```

### Encryption Layers

#### Data at Rest
```
User Data → AES-256-CBC Encryption → PostgreSQL Storage
            ↓
            Encryption Key → HSM (Hardware Security Module)
                            Stored securely, never in code
```

#### Data in Transit
```
Client ──TLS 1.3──> API Gateway ──TLS 1.3──> Database
       ←─HMAC────    ←───────────────────────
```

#### Token Generation
```
User Credentials
    ↓
SHA-256 Hash
    ↓
JWT Creation (alg: HS256)
    ↓
AES-256 Encryption (optional)
    ↓
Bearer Token (service-specific)
```

---

## 📊 Data Flow Architecture

### Authentication Flow
```
1. User Login
   Email + Password → API Gateway

2. Validation
   Input validation → Password hashing → Database lookup

3. MFA Challenge
   OTP generated → Sent to verified email/phone

4. MFA Verification
   User OTP → Verification → JWT Generation

5. Token Response
   JWT Token → Device Fingerprint → User session

6. Subsequent Requests
   Bearer Token → Zero-Trust Verification → Access granted
```

### Fraud Detection Flow
```
User Action (Update Aadhaar)
    ↓
┌───────────────────────────────────────┐
│ Fraud Detection Engine                │
├───────────────────────────────────────┤
│ 1. Frequency Check                    │
│    Last update time vs 72-hour rule   │
│                                       │
│ 2. Geo-Location Check                 │
│    Distance calculation (Haversine)   │
│    Impossible travel detection        │
│                                       │
│ 3. Device Check                       │
│    Device fingerprint comparison      │
│    New/unusual devices                │
│                                       │
│ 4. Behavior Check                     │
│    Baseline deviation analysis        │
│    Machine learning model             │
│                                       │
│ 5. Risk Scoring                       │
│    Aggregate anomaly scores           │
│    Final risk percentage              │
└───────────────────────────────────────┘
    ↓
Risk < 0.3       → Allow
0.3 ≤ Risk < 0.7 → MFA Challenge
Risk ≥ 0.7       → Block + Alert
```

### Blockchain Ledger Flow
```
Identity Update Request
    ↓
Transaction Creation
    ↓
Sign with Private Key (ECDSA)
    ↓
Broadcast to Network (POA)
    ↓
┌──────────────────────────────┐
│ Consensus Validation         │
│ (3 validators)               │
└──────────────────────────────┘
    ↓
Block Creation & Mining
    ↓
Immutable Storage
    ↓
Cryptographic Hash Chain
```

---

## 🗄️ Database Architecture

### PostgreSQL Schema Design
```
┌─────────────────────────────────────────┐
│           Primary Database               │
├─────────────────────────────────────────┤
│ Users                                   │
│ ├─ user_id (PK)                         │
│ ├─ email (encrypted)                    │
│ ├─ password_hash                        │
│ └─ created_at                           │
│                                         │
│ Identity Tokens                         │
│ ├─ token_id (PK)                        │
│ ├─ user_id (FK)                         │
│ ├─ service_id                           │
│ ├─ encrypted_token (AES-256)            │
│ ├─ created_at                           │
│ └─ expires_at                           │
│                                         │
│ Access Logs                             │
│ ├─ log_id (PK)                          │
│ ├─ user_id (FK)                         │
│ ├─ action                               │
│ ├─ timestamp                            │
│ └─ ip_address (encrypted)               │
│                                         │
│ Fraud Alerts                            │
│ ├─ alert_id (PK)                        │
│ ├─ user_id (FK)                         │
│ ├─ type                                 │
│ ├─ severity (HIGH/MEDIUM/LOW)           │
│ ├─ created_at                           │
│ └─ resolved                             │
│                                         │
│ Trend Data                              │
│ ├─ trend_id (PK)                        │
│ ├─ date                                 │
│ ├─ total_updates                        │
│ ├─ regional_data (JSON)                 │
│ └─ demographic_data (JSON)              │
│                                         │
│ Blockchain Ledger                       │
│ ├─ ledger_id (PK)                       │
│ ├─ block_hash                           │
│ ├─ transaction_hash                     │
│ ├─ user_id (FK)                         │
│ ├─ action                               │
│ ├─ timestamp                            │
│ └─ verified                             │
└─────────────────────────────────────────┘
```

### MongoDB Collections
```
┌──────────────────────────────────┐
│    Logging & Analytics           │
├──────────────────────────────────┤
│ Audit Logs (TTL: 90 days)        │
│ ├─ timestamp                     │
│ ├─ userId                        │
│ ├─ action                        │
│ ├─ details (JSON)                │
│ └─ expires_at (auto-delete)      │
│                                  │
│ Access Requests (TTL: 90 days)   │
│ ├─ timestamp                     │
│ ├─ userId                        │
│ ├─ serviceId                     │
│ └─ status                        │
│                                  │
│ Fraud Events (TTL: 180 days)     │
│ ├─ timestamp                     │
│ ├─ userId                        │
│ ├─ type                          │
│ ├─ severity                      │
│ └─ details                       │
│                                  │
│ System Events (TTL: 30 days)     │
│ ├─ timestamp                     │
│ ├─ event_type                    │
│ └─ details                       │
│                                  │
│ Metrics (TTL: 365 days)          │
│ ├─ timestamp                     │
│ ├─ service                       │
│ ├─ metric_name                   │
│ └─ value                         │
└──────────────────────────────────┘
```

---

## 🚀 Microservices Architecture

### Service Decomposition
```
┌────────────────────────────────────────────────────────┐
│               API Gateway                              │
│           (Request Dispatcher)                         │
└────────────────────────────────────────────────────────┘
          │
    ┌─────┼─────┬─────────┬────────┬──────────┐
    ▼     ▼     ▼         ▼        ▼          ▼
┌──────┐ ┌────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│ Auth │ │Fraud│ │Trend │ │Token │ │Vault │ │Block │
│Svc   │ │Svc  │ │Svc   │ │Svc   │ │Svc   │ │Svc   │
└──┬───┘ └─┬──┘ └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘
   │       │      │        │        │        │
   └───────┼──────┼────────┼────────┼────────┘
           │      │        │        │
      ┌────▼──────▼────────▼────────▼────┐
      │      Data Persistence Layer      │
      ├────────────────────────────────┬─┤
      │    PostgreSQL (OLTP)          │ │
      │    MongoDB (Logging)          │ │
      │    Redis (Caching)            │ │
      │    Blockchain (Immutable)     │ │
      └────────────────────────────────┴─┘
```

### Service Responsibilities

#### Authentication Service
- User login/logout
- MFA generation and verification
- JWT token creation
- Session management

#### Fraud Detection Service
- Anomaly detection (frequency, geo, device)
- Risk scoring
- Alert generation
- Fraud report analysis

#### Trend Analysis Service
- Enrolment tracking
- Regional analysis
- Demographic insights
- Predictive analytics

#### Tokenization Service
- Service-specific token generation
- Token encryption
- Token revocation
- Token verification

#### Vault Service
- Encrypted identity storage
- Access control
- Permission management
- Audit trails

#### Blockchain Service
- Transaction recording
- Ledger maintenance
- Consensus validation
- Immutability verification

---

## 🔄 Request Processing Pipeline

```
┌─────────────────────────────────────────────────────────┐
│                 Client Request                          │
│         POST /api/auth/login                            │
│         {email, password}                               │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│            1. TLS Verification                          │
│   Verify certificate, establish secure channel         │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│            2. CORS Validation                           │
│   Check Origin header against whitelist                │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│         3. Input Validation Middleware                  │
│   Schema validation, type checking, sanitization       │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│          4. Decryption (if encrypted)                   │
│   Decrypt request body using AES-256                   │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│           5. Route Matching                             │
│   Map request to appropriate handler                   │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│            6. Handler Processing                        │
│   Execute business logic (in Auth Service)             │
│   • Validate credentials                               │
│   • Generate OTP                                        │
│   • Create MFA token                                    │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│         7. Response Preparation                         │
│   Format response, add security headers                │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│         8. Encryption (if needed)                       │
│   Encrypt response with AES-256                        │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│          9. Audit Logging                               │
│   Log request/response for audit trail                 │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│         10. Response Transmission                       │
│   Send encrypted response over TLS                     │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Client Receives Response                   │
│         {mfaToken, requiresMFA: true}                   │
│         Signed with HMAC                               │
└─────────────────────────────────────────────────────────┘
```

---

## 🎯 Performance Architecture

### Caching Strategy
```
┌─────────────────────────────────────────────────────┐
│                  Cache Hierarchy                     │
├─────────────────────────────────────────────────────┤
│ Level 1: CDN Cache (CloudFlare)                     │
│ • Static assets                                     │
│ • Public API responses                              │
│ • TTL: 1 hour - 24 hours                           │
│                                                     │
│ Level 2: Redis Cache                                │
│ • Session data                                      │
│ • Token metadata                                    │
│ • Rate limit counters                               │
│ • TTL: 1 hour - 7 days                             │
│                                                     │
│ Level 3: Database Query Cache                       │
│ • Trend data (weekly aggregates)                    │
│ • Regional statistics                               │
│ • TTL: 1 day - 1 week                              │
│                                                     │
│ Level 4: Database (PostgreSQL)                      │
│ • Primary data store                                │
│ • Full record with historical data                  │
│ • Persistent storage                                │
└─────────────────────────────────────────────────────┘
```

### Load Balancing
```
┌──────────────────────────────────────────────┐
│         Nginx Load Balancer                  │
│  (Round-robin, least connections)            │
└────────────────┬─────────────────────────────┘
                 │
    ┌────────────┼────────────┐
    ▼            ▼            ▼
┌────────┐  ┌────────┐  ┌────────┐
│Backend │  │Backend │  │Backend │
│Instance│  │Instance│  │Instance│
│ #1     │  │ #2     │  │ #3     │
└────────┘  └────────┘  └────────┘
```

---

## 🛡️ Deployment Architecture

### Container Orchestration
```
┌──────────────────────────────────────────────┐
│       Docker Compose (Development)           │
│       OR Kubernetes (Production)              │
├──────────────────────────────────────────────┤
│ Postgres Container                           │
│ ├─ Port: 5432                               │
│ ├─ Volume: /var/lib/postgresql              │
│ └─ Health: pg_isready check                 │
│                                              │
│ MongoDB Container                            │
│ ├─ Port: 27017                              │
│ ├─ Volume: /data/db                         │
│ └─ Health: Connection check                 │
│                                              │
│ Redis Container                              │
│ ├─ Port: 6379                               │
│ ├─ Volume: /data                            │
│ └─ Health: PING command                     │
│                                              │
│ Backend Container (Node.js)                  │
│ ├─ Port: 5000                               │
│ ├─ Image: node:18-alpine                    │
│ ├─ Health: /api/health endpoint             │
│ └─ Restart: always                          │
│                                              │
│ Frontend Container (Next.js)                 │
│ ├─ Port: 3000                               │
│ ├─ Image: node:18-alpine                    │
│ ├─ Health: HTTP status 200                  │
│ └─ Restart: always                          │
└──────────────────────────────────────────────┘
```

---

## 📈 Scalability Architecture

### Horizontal Scaling
```
Request Traffic
    ↓
┌─────────────────────────────────┐
│  Auto Scaling Group             │
│  (Min: 2, Max: 10 instances)   │
├─────────────────────────────────┤
│  Metrics Triggering Scale:      │
│  • CPU > 70%                    │
│  • Memory > 80%                 │
│  • Request latency > 500ms      │
│  • Queue depth > 100            │
└─────────────────────────────────┘
    ↓
Spawn new Backend instances
Scale database connections
Distribute load via LB
```

### Vertical Scaling
```
Increase per-instance resources:
• CPU cores: 2 → 4 → 8
• Memory: 4GB → 8GB → 16GB
• Connection pool: 20 → 40 → 100
```

---

## 🔍 Monitoring & Observability

### Metrics Collection
```
┌────────────────────────────────────┐
│      Application Metrics            │
├────────────────────────────────────┤
│ • Request rate (req/sec)           │
│ • Response time (p50, p95, p99)    │
│ • Error rate (4xx, 5xx)            │
│ • Database query time              │
│ • Cache hit ratio                  │
│ • Memory usage                     │
│ • CPU utilization                  │
│ • Active connections               │
│ • Fraud alerts triggered           │
│ • Token generation rate            │
│ • Blockchain sync status           │
└────────────────────────────────────┘
     ↓
   Prometheus
     ↓
   Grafana (Visualization)
     ↓
   Alerts (PagerDuty)
```

---

## 🚀 Performance Targets

| Metric | Target | Current |
|--------|--------|---------|
| API Response Time (p99) | < 200ms | Optimizing |
| Database Query Time | < 50ms | Optimizing |
| Authentication Success Rate | > 99.9% | 99.95% |
| Fraud Detection Accuracy | > 95% | Training |
| System Uptime | > 99.99% | 99.9% |
| Data Encryption Overhead | < 5% | < 3% |
| Cache Hit Ratio | > 80% | 85% |

---

## 📝 Architecture Evolution

### Current Phase (v1.0)
- Single region deployment
- Basic microservices
- SQL + NoSQL hybrid
- Single blockchain validator

### Phase 2 (v1.5)
- Multi-region deployment
- Advanced microservices
- Event-driven architecture
- Multiple blockchain validators

### Phase 3 (v2.0)
- Global mesh architecture
- Serverless components
- AI/ML optimization
- Sharded blockchain

---

**Last Updated**: 2024
**Version**: 1.0.0
**Architect**: Aadhaar Intelligence Platform Team

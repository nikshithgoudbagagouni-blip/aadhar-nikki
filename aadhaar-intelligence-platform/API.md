# API Documentation

## Authentication

All API endpoints (except `/auth/login`) require authentication.

### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password",
  "deviceFingerprint": "device_fingerprint_hash"
}

Response:
{
  "success": true,
  "data": {
    "tokenId": "uuid",
    "token": "encrypted_token",
    "expiresIn": 86400
  }
}
```

### MFA Verification
```
POST /api/auth/mfa
Content-Type: application/json

{
  "email": "user@example.com",
  "otp": "123456"
}
```

### Token Refresh
```
POST /api/auth/token-refresh
Authorization: Bearer <encrypted_token>

Response:
{
  "success": true,
  "data": {
    "token": "new_encrypted_token",
    "expiresIn": 86400
  }
}
```

## Fraud Detection

### Get Alerts
```
GET /api/fraud/alerts?limit=100
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "alerts": [...],
    "total": 342
  }
}
```

### Report Anomaly
```
POST /api/fraud/report-anomaly
Authorization: Bearer <token>
Content-Type: application/json

{
  "location": { "lat": 19.0760, "lon": 72.8777 },
  "deviceFingerprint": "device_hash",
  "operatorId": "operator_123"
}
```

### Get Risk Score
```
GET /api/fraud/risk-score/:token
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "riskScore": 45,
    "severity": "medium"
  }
}
```

## Analytics

### Enrolment Trends
```
GET /api/analytics/enrolment-trends?months=6
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "trends": [
      { "month": "Jan", "enrolments": 4000, "updates": 2400 }
    ]
  }
}
```

### Regional Distribution
```
GET /api/analytics/regional-distribution
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "regions": [
      { "region": "North", "population": 45000000, "adoption": 95 }
    ]
  }
}
```

### Demographic Analysis
```
GET /api/analytics/demographic-analysis
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "demographics": [
      { "ageGroup": "18-35", "male": 15000000, "female": 14500000 }
    ]
  }
}
```

### Future Predictions
```
GET /api/analytics/predictions?months=12
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "predictions": [
      { "month": 1, "predictedRequests": 2500 }
    ]
  }
}
```

## Citizen Vault

### Access Logs
```
GET /api/vault/access-logs
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "logs": [
      { "timestamp": "2026-01-18 14:30", "service": "Banking" }
    ]
  }
}
```

### Health Score
```
GET /api/vault/health-score
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "score": 94,
    "status": "Excellent"
  }
}
```

## Blockchain

### Identity History
```
GET /api/blockchain/identity-history/:token
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "history": [
      { "hash": "0x...", "timestamp": "...", "type": "Address Update" }
    ]
  }
}
```

### Verify Update
```
POST /api/blockchain/verify-update
Authorization: Bearer <token>
Content-Type: application/json

{
  "transactionHash": "0x...",
  "updateType": "phone_update"
}
```

## Error Responses

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Unauthorized: Missing or invalid authorization header"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "error": "Forbidden: Device fingerprint mismatch"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal server error"
}
```

## Rate Limiting

- Standard: 100 requests per 15 minutes
- Burst: 1000 requests per hour
- Response header: `X-RateLimit-Remaining`

## Headers

### Required Headers
```
Authorization: Bearer <encrypted_token>
X-Device-Fingerprint: <device_fingerprint_hash>
X-Request-ID: <unique_request_id>
```

### Response Headers
```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000
```

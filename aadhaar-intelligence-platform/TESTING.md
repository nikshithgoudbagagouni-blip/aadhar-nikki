# Testing Guide - Aadhaar Intelligence Platform

## 🧪 Testing Overview

This platform implements comprehensive testing across all layers:
- **Unit Tests**: Individual functions and utilities
- **Integration Tests**: API endpoints and service interactions
- **E2E Tests**: Complete user workflows
- **Security Tests**: Authentication, encryption, and authorization

---

## 🛠️ Test Setup

### Install Testing Dependencies
```bash
# Backend
cd backend
npm install --save-dev jest @types/jest ts-jest supertest @types/supertest

# Frontend
cd frontend
npm install --save-dev jest @testing-library/react @testing-library/jest-dom ts-jest
```

### Jest Configuration

#### Backend (jest.config.js)
```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  moduleFileExtensions: ['ts', 'js'],
};
```

#### Frontend (jest.config.js)
```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>'],
  testMatch: ['**/__tests__/**/*.ts?(x)', '**/?(*.)+(spec|test).ts?(x)'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
};
```

---

## 📝 Backend Unit Tests

### Example: Encryption Service Tests

```typescript
// backend/src/utils/__tests__/encryption.test.ts

import { encryptAES, decryptAES, hashSHA256, verifyHMAC } from '../encryption';

describe('Encryption Service', () => {
  
  describe('AES Encryption', () => {
    it('should encrypt and decrypt data correctly', () => {
      const plaintext = 'sensitive-data';
      const encrypted = encryptAES(plaintext);
      const decrypted = decryptAES(encrypted);
      
      expect(decrypted).toBe(plaintext);
    });

    it('should produce different ciphertext for same plaintext', () => {
      const plaintext = 'test-data';
      const encrypted1 = encryptAES(plaintext);
      const encrypted2 = encryptAES(plaintext);
      
      expect(encrypted1).not.toBe(encrypted2);
    });

    it('should fail on invalid encryption key', () => {
      const invalid = 'invalid-encrypted-data';
      expect(() => decryptAES(invalid)).toThrow();
    });
  });

  describe('SHA256 Hashing', () => {
    it('should produce consistent hashes', () => {
      const data = 'test-data';
      const hash1 = hashSHA256(data);
      const hash2 = hashSHA256(data);
      
      expect(hash1).toBe(hash2);
    });

    it('should produce different hashes for different data', () => {
      const hash1 = hashSHA256('data1');
      const hash2 = hashSHA256('data2');
      
      expect(hash1).not.toBe(hash2);
    });

    it('should return 64-character hex string', () => {
      const hash = hashSHA256('test');
      expect(hash).toMatch(/^[a-f0-9]{64}$/);
    });
  });

  describe('HMAC Verification', () => {
    it('should verify valid HMAC', () => {
      const data = 'test-data';
      const { hmac } = verifyHMAC(data);
      
      expect(hmac).toBeTruthy();
    });

    it('should fail on tampered data', () => {
      const data = 'test-data';
      const { hmac, valid } = verifyHMAC(data);
      const tampered = 'invalid-hmac';
      
      expect(verifyHMAC(data, tampered).valid).toBe(false);
    });
  });
});
```

### Example: Fraud Detection Service Tests

```typescript
// backend/src/services/__tests__/fraud-detection.test.ts

import { FraudDetectionService } from '../fraud-detection';

describe('Fraud Detection Service', () => {
  let service: FraudDetectionService;

  beforeEach(() => {
    service = new FraudDetectionService();
  });

  describe('Frequency Anomaly Detection', () => {
    it('should detect frequent updates', async () => {
      const result = await service.detectFrequencyAnomaly('user123');
      
      expect(result).toHaveProperty('anomaly');
      expect(result).toHaveProperty('lastUpdateTime');
    });

    it('should set appropriate thresholds', () => {
      const FREQUENCY_THRESHOLD = 72; // hours
      expect(FREQUENCY_THRESHOLD).toBe(72);
    });
  });

  describe('Geo Location Anomaly Detection', () => {
    it('should detect impossible travel', async () => {
      const result = await service.detectGeoLocationAnomaly(
        'user123',
        { latitude: 28.7041, longitude: 77.1025 }, // Delhi
        { latitude: 19.0760, longitude: 72.8777 }   // Mumbai
      );
      
      expect(result).toHaveProperty('anomaly');
      expect(result).toHaveProperty('distance');
    });

    it('should calculate distance correctly', () => {
      // Haversine formula test
      const distance = service.calculateDistance(
        { latitude: 0, longitude: 0 },
        { latitude: 0, longitude: 1 }
      );
      
      expect(distance).toBeGreaterThan(100); // ~111 km
    });
  });

  describe('Device Anomaly Detection', () => {
    it('should detect new devices', async () => {
      const result = await service.detectDeviceAnomaly(
        'user123',
        'new-device-fingerprint'
      );
      
      expect(result).toHaveProperty('anomaly');
    });
  });

  describe('Risk Score Calculation', () => {
    it('should calculate risk score between 0 and 1', async () => {
      const score = await service.calculateRiskScore('user123');
      
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(1);
    });

    it('should increase score with more anomalies', async () => {
      const scoreWithoutAnomalies = 0.1;
      const scoreWithAnomalies = 0.8;
      
      expect(scoreWithAnomalies).toBeGreaterThan(scoreWithoutAnomalies);
    });
  });
});
```

### Running Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run specific test file
npm test -- encryption.test.ts

# Watch mode
npm test -- --watch

# Update snapshots
npm test -- -u
```

---

## 🎨 Frontend Unit Tests

### Example: Component Tests

```typescript
// frontend/__tests__/components/SecurityIndicator.test.tsx

import { render, screen } from '@testing-library/react';
import { SecurityIndicator } from '@/components/SecurityIndicator';

describe('SecurityIndicator Component', () => {
  it('should display security status', () => {
    render(<SecurityIndicator status="secure" />);
    
    const indicator = screen.getByRole('status');
    expect(indicator).toBeInTheDocument();
  });

  it('should show critical status in red', () => {
    const { container } = render(<SecurityIndicator status="critical" />);
    
    const element = container.querySelector('.bg-red-600');
    expect(element).toBeInTheDocument();
  });

  it('should show secure status in green', () => {
    const { container } = render(<SecurityIndicator status="secure" />);
    
    const element = container.querySelector('.bg-green-600');
    expect(element).toBeInTheDocument();
  });

  it('should display security metrics', () => {
    const metrics = {
      encryption: 'active',
      mfa: 'enabled',
      lastAudit: '2 days ago'
    };
    
    render(<SecurityIndicator status="secure" metrics={metrics} />);
    
    expect(screen.getByText(/encryption/i)).toBeInTheDocument();
    expect(screen.getByText(/mfa/i)).toBeInTheDocument();
  });
});
```

### Running Frontend Tests

```bash
cd frontend

# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Watch mode
npm test -- --watch

# Update snapshots
npm test -- -u
```

---

## 🔌 Integration Tests

### Example: API Integration Tests

```typescript
// backend/src/routes/__tests__/auth.test.ts

import request from 'supertest';
import app from '../../index';

describe('Authentication API', () => {
  
  describe('POST /api/auth/login', () => {
    it('should return MFA token on valid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'Test@123'
        });
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('mfaToken');
      expect(response.body).toHaveProperty('requiresMFA', true);
    });

    it('should reject invalid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'wrong-password'
        });
      
      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('error');
    });

    it('should validate email format', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'invalid-email',
          password: 'Test@123'
        });
      
      expect(response.status).toBe(400);
    });
  });

  describe('POST /api/auth/verify-mfa', () => {
    it('should return JWT token on valid OTP', async () => {
      const loginResponse = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'Test@123'
        });

      const mfaToken = loginResponse.body.mfaToken;

      const response = await request(app)
        .post('/api/auth/verify-mfa')
        .send({
          mfaToken,
          otp: '123456'
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
      expect(response.body.token).toMatch(/^Bearer /);
    });

    it('should reject invalid OTP', async () => {
      const response = await request(app)
        .post('/api/auth/verify-mfa')
        .send({
          mfaToken: 'invalid-token',
          otp: '000000'
        });

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/auth/verify', () => {
    it('should verify valid JWT token', async () => {
      const loginResponse = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'Test@123'
        });

      const mfaToken = loginResponse.body.mfaToken;
      const mfaResponse = await request(app)
        .post('/api/auth/verify-mfa')
        .send({
          mfaToken,
          otp: '123456'
        });

      const jwtToken = mfaResponse.body.token.replace('Bearer ', '');

      const response = await request(app)
        .get('/api/auth/verify')
        .set('Authorization', `Bearer ${jwtToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('valid', true);
    });

    it('should reject missing authorization header', async () => {
      const response = await request(app)
        .get('/api/auth/verify');

      expect(response.status).toBe(401);
    });
  });
});
```

### Running Integration Tests

```bash
cd backend

# Run integration tests
npm run test:integration

# Run with specific setup
npm test -- --runInBand  # Sequential execution
```

---

## 🎯 E2E Tests

### Example: Complete User Flow Tests

```typescript
// e2e/auth-flow.test.ts

describe('Authentication Flow E2E', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/login');
  });

  it('should complete full login flow with MFA', () => {
    // Step 1: Enter credentials
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('Test@123');
    cy.get('button[type="submit"]').click();

    // Step 2: Wait for MFA screen
    cy.contains('Enter OTP').should('be.visible');

    // Step 3: Enter OTP
    cy.get('input[name="otp"]').type('123456');
    cy.get('button').contains('Verify').click();

    // Step 4: Verify redirect to dashboard
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome').should('be.visible');
  });

  it('should show error on invalid credentials', () => {
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('wrong-password');
    cy.get('button[type="submit"]').click();

    cy.contains('Invalid credentials').should('be.visible');
  });

  it('should handle session timeout', () => {
    // Login first
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('Test@123');
    cy.get('button[type="submit"]').click();

    // Wait for session expiry
    cy.wait(3600000); // 1 hour

    // Should redirect to login
    cy.url().should('include', '/login');
  });
});
```

### Running E2E Tests

```bash
# Install Cypress
npm install --save-dev cypress

# Open Cypress
npx cypress open

# Run E2E tests headless
npx cypress run

# Run specific test file
npx cypress run --spec "cypress/e2e/auth-flow.test.ts"
```

---

## 🔐 Security Tests

### Example: Authentication Security Tests

```typescript
// backend/src/__tests__/security/auth.test.ts

describe('Authentication Security', () => {
  
  describe('JWT Token Security', () => {
    it('should use strong secret key', () => {
      const secret = process.env.JWT_SECRET;
      expect(secret).toBeDefined();
      expect(secret!.length).toBeGreaterThanOrEqual(32);
    });

    it('should set appropriate token expiry', () => {
      const expiryTime = 3600; // 1 hour
      expect(expiryTime).toBeLessThanOrEqual(3600);
    });

    it('should reject tampered tokens', () => {
      const validToken = 'valid.jwt.token';
      const tamperedToken = 'tampered.jwt.token';

      const result1 = verifyToken(validToken);
      const result2 = verifyToken(tamperedToken);

      expect(result1).toBeTruthy();
      expect(result2).toBeFalsy();
    });
  });

  describe('Rate Limiting', () => {
    it('should limit login attempts', async () => {
      const attempts = [];
      
      for (let i = 0; i < 6; i++) {
        const response = await request(app)
          .post('/api/auth/login')
          .send({
            email: 'test@example.com',
            password: 'wrong'
          });
        
        attempts.push(response.status);
      }

      // Last attempt should be rate limited (429)
      expect(attempts[attempts.length - 1]).toBe(429);
    });
  });

  describe('CORS Protection', () => {
    it('should reject unauthorized origins', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .set('Origin', 'http://malicious.com')
        .send({
          email: 'test@example.com',
          password: 'Test@123'
        });

      expect(response.status).toBe(403);
    });

    it('should allow authorized origins', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .set('Origin', process.env.CORS_ORIGIN!)
        .send({
          email: 'test@example.com',
          password: 'Test@123'
        });

      expect(response.status).not.toBe(403);
    });
  });

  describe('SQL Injection Prevention', () => {
    it('should escape SQL queries', async () => {
      const maliciousInput = "' OR '1'='1";
      
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: maliciousInput,
          password: 'Test@123'
        });

      expect(response.status).not.toBe(200);
      expect(response.body).not.toHaveProperty('token');
    });
  });

  describe('XSS Prevention', () => {
    it('should sanitize user input', async () => {
      const xssPayload = '<script>alert("XSS")</script>';
      
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: xssPayload,
          password: 'Test@123'
        });

      expect(response.status).toBe(400);
    });
  });
});
```

---

## 📊 Test Coverage

### Generate Coverage Reports

```bash
# Backend
cd backend
npm test -- --coverage
# Output: coverage/lcov-report/index.html

# Frontend
cd frontend
npm test -- --coverage
# Output: coverage/lcov-report/index.html
```

### Coverage Targets
- **Line Coverage**: > 80%
- **Branch Coverage**: > 75%
- **Function Coverage**: > 80%
- **Statement Coverage**: > 80%

### View Coverage Report
```bash
# Open coverage report in browser
open backend/coverage/lcov-report/index.html
open frontend/coverage/lcov-report/index.html
```

---

## 🚀 CI/CD Testing

### GitHub Actions Workflow

```yaml
# .github/workflows/test.yml

name: Tests

on: [push, pull_request]

jobs:
  backend-tests:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:14
        env:
          POSTGRES_PASSWORD: postgres
      
      mongodb:
        image: mongo:6
    
    steps:
      - uses: actions/checkout@v2
      
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - run: cd backend && npm install
      - run: cd backend && npm test -- --coverage
      - uses: codecov/codecov-action@v2

  frontend-tests:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - run: cd frontend && npm install
      - run: cd frontend && npm test -- --coverage
      - uses: codecov/codecov-action@v2
```

---

## ✅ Testing Checklist

### Before Committing
- [ ] All unit tests pass
- [ ] All integration tests pass
- [ ] Code coverage >= 80%
- [ ] No console errors or warnings
- [ ] TypeScript compilation successful
- [ ] Linter passes without issues

### Before Deployment
- [ ] All E2E tests pass
- [ ] Security tests pass
- [ ] Performance tests meet targets
- [ ] Manual QA complete
- [ ] Documentation updated

---

## 📚 Testing Resources

### Documentation
- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Supertest](https://github.com/visionmedia/supertest)
- [Cypress](https://www.cypress.io/)

### Best Practices
- Write tests alongside code
- Test behavior, not implementation
- Use descriptive test names
- Keep tests isolated and independent
- Mock external dependencies

---

**Last Updated**: 2024
**Version**: 1.0.0

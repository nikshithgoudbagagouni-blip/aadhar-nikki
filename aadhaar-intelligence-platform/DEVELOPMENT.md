# Development Guide - Aadhaar Intelligence Platform

## 📋 Prerequisites

### System Requirements
- **Node.js**: 18.x or higher
- **npm**: 9.x or higher
- **Docker**: 20.10+ with Docker Compose
- **RAM**: Minimum 4GB for development
- **Disk Space**: 10GB+ for dependencies and images
- **Python**: 3.8+ (for ML model training - optional)

### Required Tools
```bash
# Verify installations
node --version    # Should be v18.x or higher
npm --version     # Should be 9.x or higher
docker --version  # Should be 20.10+
```

---

## 🚀 Quick Start (5 minutes)

### 1. Clone and Navigate
```bash
cd aadhaar-intelligence-platform
```

### 2. Install Dependencies
```bash
# Root level
npm install

# Frontend
cd frontend && npm install && cd ..

# Backend
cd backend && npm install && cd ..
```

### 3. Configure Environment
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your values
# Default values work for local development
```

### 4. Start Services
```bash
# Option A: Using Docker (Recommended)
docker-compose up -d

# Option B: Using quick-start script
./start.sh

# Option C: Manual startup
cd frontend && npm run dev &  # Terminal 1
cd backend && npm run dev &   # Terminal 2
```

### 5. Access Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health

---

## 🔧 Development Workflow

### Starting Development Servers

#### Frontend Development
```bash
cd frontend

# Start Next.js dev server (hot reload enabled)
npm run dev

# Output:
# ▲ Next.js 14.0.0
# - Local: http://localhost:3000
```

#### Backend Development
```bash
cd backend

# Start Express server with ts-node (hot reload with nodemon)
npm run dev

# Output:
# ✅ Express API running on http://localhost:5000
```

#### Running Both Simultaneously
```bash
# Terminal 1: Frontend
cd frontend && npm run dev

# Terminal 2: Backend
cd backend && npm run dev

# Terminal 3: Monitor services
docker-compose logs -f
```

### Code Compilation

#### Frontend Build
```bash
cd frontend
npm run build    # Creates .next directory
npm start        # Runs production build
```

#### Backend Build
```bash
cd backend
npm run build    # Compiles TypeScript to dist/
npm start        # Runs compiled JavaScript
```

### Testing

#### Frontend Tests (with Jest)
```bash
cd frontend
npm run test              # Run all tests
npm run test -- --watch  # Watch mode
npm run test -- coverage # Coverage report
```

#### Backend Tests (with Jest)
```bash
cd backend
npm run test              # Run all tests
npm run test -- --watch  # Watch mode
npm run test:e2e         # End-to-end tests
```

### Code Quality

#### Linting
```bash
# Frontend
cd frontend && npm run lint

# Backend
cd backend && npm run lint

# Fix issues automatically
npm run lint -- --fix
```

#### TypeScript Checking
```bash
# Frontend
cd frontend && npx tsc --noEmit

# Backend
cd backend && npx tsc --noEmit
```

---

## 🐳 Docker Development

### View All Services
```bash
docker-compose ps

# Output shows:
# - PostgreSQL (port 5432)
# - MongoDB (port 27017)
# - Redis (port 6379)
# - Backend (port 5000)
# - Frontend (port 3000)
```

### View Service Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres

# Last 100 lines
docker-compose logs --tail=100 postgres
```

### Database Access

#### PostgreSQL
```bash
# Connect to PostgreSQL
docker-compose exec postgres psql -U aadhaar_user -d aadhaar_db

# Common commands:
\dt                              # List tables
\d users                          # Describe table
SELECT COUNT(*) FROM users;       # Row count
\q                                # Exit
```

#### MongoDB
```bash
# Connect to MongoDB
docker-compose exec mongodb mongosh

# Common commands:
show databases                    # List databases
db.getSiblingDB('aadhaar_db')     # Switch database
db.audit_logs.find()              # Query collection
db.audit_logs.countDocuments()    # Count documents
exit                              # Exit
```

#### Redis
```bash
# Connect to Redis
docker-compose exec redis redis-cli

# Common commands:
KEYS *                            # List all keys
GET key_name                      # Get value
SET key value EX 3600             # Set with expiry
FLUSHALL                          # Clear all
exit                              # Exit
```

### Container Management
```bash
# Stop services
docker-compose stop

# Start services
docker-compose start

# Rebuild containers
docker-compose up -d --build

# Remove all (careful!)
docker-compose down

# Remove with volumes
docker-compose down -v
```

---

## 📁 Project Structure

### Frontend (`frontend/`)
```
frontend/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── login/page.tsx     # Authentication
│   ├── trends/page.tsx    # Analytics
│   ├── vault/page.tsx     # Citizen vault
│   ├── fraud/page.tsx     # Fraud detection
│   ├── blockchain/page.tsx # Ledger
│   ├── security/page.tsx  # Security architecture
│   └── admin/page.tsx     # Admin panel
├── components/            # Reusable components
├── lib/                   # Utilities & API client
│   ├── api.ts            # Encryption & HTTP
│   └── store.ts          # State management
├── styles/               # Global CSS
└── public/               # Static assets
```

### Backend (`backend/`)
```
backend/src/
├── index.ts              # API Gateway
├── routes/               # Endpoint handlers
│   ├── auth.ts          # Authentication
│   ├── fraud.ts         # Fraud detection
│   ├── analytics.ts     # Analytics
│   ├── tokenization.ts  # Tokenization
│   └── vault.ts         # Vault management
├── middleware/           # Express middleware
│   ├── auth.ts          # Zero-Trust auth
│   ├── errorHandler.ts  # Error handling
│   └── auditLog.ts      # Audit logging
├── services/            # Business logic
│   ├── fraud-detection.ts
│   ├── trend-analysis.ts
│   ├── tokenization.ts
│   └── vault.ts
└── utils/               # Utilities
    ├── encryption.ts    # AES-256
    ├── tokenization.ts  # JWT
    └── validation.ts    # Input validation
```

### Infrastructure (`infrastructure/`)
```
infrastructure/
├── postgres-schema.sql   # PostgreSQL DDL
├── mongodb-init.js      # MongoDB setup
└── blockchain-init.js   # Blockchain config
```

---

## 🔐 Security Development

### Encryption/Decryption in Code

#### Backend Example
```typescript
import { encryptAES, decryptAES } from './utils/encryption';

// Encrypt sensitive data
const sensitiveData = "user@example.com";
const encrypted = encryptAES(sensitiveData);

// Decrypt when needed
const decrypted = decryptAES(encrypted);
```

#### Frontend Example
```typescript
import { api } from '@/lib/api';

// API client handles encryption automatically
const response = await api.post('/api/auth/login', {
  email: "user@example.com",
  password: "secure_password"
});
```

### Authentication Testing

#### Test MFA Login Flow
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test@123"
  }'

# Response: { mfaToken, requiresMFA: true }
```

#### Verify Token
```bash
curl -X GET http://localhost:5000/api/auth/verify \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 📊 API Development

### Creating New Endpoints

#### Example: New Fraud Alert Endpoint
```typescript
// backend/src/routes/fraud.ts

router.post('/alert', authMiddleware, async (req, res) => {
  const { userId, type, severity } = req.body;
  
  // Validate input
  if (!userId || !type) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  
  try {
    // Process alert
    const alert = await fraudService.createAlert({
      userId,
      type,
      severity: severity || 'medium',
      timestamp: new Date()
    });
    
    res.status(201).json(alert);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Testing Endpoints

#### Using cURL
```bash
# GET request
curl http://localhost:5000/api/analytics/trends

# POST request
curl -X POST http://localhost:5000/api/fraud/report \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"anomalyType": "frequency"}'
```

#### Using Postman
1. Import API collection from `docs/postman_collection.json`
2. Set environment variables: `base_url`, `auth_token`
3. Run requests with authentication

#### Using Thunder Client (VS Code)
1. Install Thunder Client extension
2. Create requests in Thunder Client panel
3. Save to workspace

---

## 🎨 Frontend Development

### Adding New Pages

#### Create New Page
```bash
mkdir -p frontend/app/new-feature
touch frontend/app/new-feature/page.tsx
```

#### Page Template
```typescript
'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';

export default function NewFeaturePage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Fetch data on mount
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Your content */}
      </main>
    </div>
  );
}
```

### Using State Management

#### Zustand Store
```typescript
// In components
import { useStore } from '@/lib/store';

export function MyComponent() {
  const { user, setUser } = useStore();
  
  return <div>Hello {user?.name}</div>;
}
```

---

## 🚨 Debugging

### Debug Backend with Node Inspector
```bash
# Terminal 1: Start with debugger
node --inspect backend/src/index.ts

# Terminal 2: Attach debugger
node inspect localhost:9229
```

### VS Code Debugging

#### Backend Debug Configuration
```json
{
  "type": "node",
  "request": "launch",
  "name": "Backend",
  "program": "${workspaceFolder}/backend/src/index.ts",
  "restart": true,
  "runtimeArgs": ["-r", "ts-node/register"],
  "console": "integratedTerminal"
}
```

#### Frontend Debug Configuration
```json
{
  "name": "Frontend",
  "type": "chrome",
  "request": "attach",
  "port": 9222,
  "pathMapping": {
    "/": "${workspaceFolder}/frontend/",
    "/_next/": "${workspaceFolder}/frontend/.next/"
  }
}
```

### Common Issues

#### Port Already in Use
```bash
# Find process on port 3000
lsof -i :3000

# Kill process
kill -9 PID
```

#### Database Connection Issues
```bash
# Check Docker containers
docker-compose ps

# Rebuild containers
docker-compose down
docker-compose up -d --build

# Check logs
docker-compose logs postgres
```

#### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install

# Clear build cache
rm -rf .next
npm run build
```

---

## 📝 Code Standards

### TypeScript Conventions
- Use strict type definitions
- Avoid `any` type
- Use interfaces for object shapes
- Generic types for reusable logic

### React/Next.js Conventions
- Use functional components
- Use hooks for state management
- Use `'use client'` for client components
- Use layouts for shared UI

### Express/Node Conventions
- Use async/await for promises
- Validate input in middleware
- Use try/catch for error handling
- Return consistent JSON responses

### Git Commit Messages
```
feat: Add new fraud detection algorithm
fix: Resolve authentication token expiry issue
docs: Update API documentation
style: Format code with prettier
refactor: Reorganize authentication middleware
test: Add unit tests for encryption module
```

---

## 📦 Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] No console errors or warnings
- [ ] TypeScript compilation successful
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Security headers configured

### Production Build
```bash
# Frontend
cd frontend && npm run build && npm start

# Backend
cd backend && npm run build && npm start
```

### Monitoring
- Set up error tracking (Sentry)
- Configure logging (ELK Stack)
- Enable performance monitoring
- Set up alerts

---

## 🆘 Getting Help

### Documentation
- [README.md](README.md) - Project overview
- [API.md](API.md) - API documentation
- [SECURITY.md](SECURITY.md) - Security guidelines
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide

### Resources
- [Next.js Docs](https://nextjs.org/docs)
- [Express Docs](https://expressjs.com/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [MongoDB Docs](https://docs.mongodb.com/)

### Troubleshooting
- Check `.github/copilot-instructions.md` for development tips
- Review recent git commits for changes
- Check application logs in Docker
- Run linters: `npm run lint`

---

## 🔄 Development Cycle

1. **Plan**: Define feature requirements
2. **Create Branch**: `git checkout -b feature/new-feature`
3. **Code**: Implement changes
4. **Test**: Run tests and verify locally
5. **Commit**: `git commit -m "feat: description"`
6. **Push**: `git push origin feature/new-feature`
7. **PR**: Create pull request for review
8. **Review**: Address feedback
9. **Merge**: Merge to main branch
10. **Deploy**: Deploy to production

---

## 📞 Support

For issues or questions:
1. Check documentation first
2. Search existing GitHub issues
3. Create new issue with details
4. Contact development team

**Last Updated**: 2024
**Version**: 1.0.0

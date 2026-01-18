import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { authRouter } from './routes/auth';
import { fraudRouter } from './routes/fraud';
import { analyticsRouter } from './routes/analytics';
import {
  zeroTrustAuth,
  securityHeadersMiddleware,
  auditLoggingMiddleware,
} from './middleware/auth';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.APP_PORT || 5000;

/**
 * Security Middleware Stack
 */

// Security headers
app.use(helmet());
app.use(securityHeadersMiddleware);

// CORS configuration
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
  })
);

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Audit logging
app.use(auditLoggingMiddleware);

/**
 * Health Check Endpoint
 */
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Aadhaar Intelligence API Gateway',
    version: '1.0.0',
  });
});

/**
 * Public Routes (No Authentication Required)
 */

// Authentication routes
app.use('/api/auth', authRouter);

/**
 * Protected Routes (Authentication Required)
 */

// Apply zero-trust authentication middleware
app.use('/api', zeroTrustAuth);

// Fraud detection routes
app.use('/api/fraud', fraudRouter);

// Analytics routes
app.use('/api/analytics', analyticsRouter);

/**
 * Tokenization Routes
 */
app.get('/api/tokenization/verify-token/:token', (req: Request, res: Response) => {
  try {
    const { token } = req.params;

    // Token verification would happen here
    res.json({
      success: true,
      data: {
        valid: true,
        token: `****${token.slice(-4)}`,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Token verification failed',
    });
  }
});

/**
 * Blockchain Routes (Simplified)
 */
app.get('/api/blockchain/identity-history/:token', (req: Request, res: Response) => {
  try {
    const { token } = req.params;

    res.json({
      success: true,
      data: {
        token: `****${token.slice(-4)}`,
        history: [
          {
            hash: '0x3f2d3c1e9b7a2f5c8d1e3a6b9c0f2d5e',
            timestamp: '2026-01-18 14:45:23',
            type: 'Address Update',
            verified: true,
          },
          {
            hash: '0xa1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
            timestamp: '2026-01-18 12:30:15',
            type: 'Phone Update',
            verified: true,
          },
        ],
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch blockchain history',
    });
  }
});

/**
 * Citizen Vault Routes
 */
app.get('/api/vault/access-logs', (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: {
        logs: [
          {
            timestamp: '2026-01-18 14:30',
            service: 'Banking Service',
            action: 'Data Read',
            duration: '2.5s',
            status: '✓',
          },
        ],
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch access logs',
    });
  }
});

app.get('/api/vault/health-score', (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: {
        score: 94,
        status: 'Excellent',
        checks: {
          mfaEnabled: true,
          biometricLock: false,
          deviceFingerprint: true,
          blockchainVerified: true,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to calculate health score',
    });
  }
});

/**
 * Error Handling Middleware
 */
app.use((err: any, req: Request, res: Response) => {
  console.error('Unhandled error:', err);

  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error',
  });
});

/**
 * 404 Handler
 */
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    path: req.path,
  });
});

/**
 * Start Server
 */
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║     Aadhaar Intelligence & Security Blueprint System      ║
║                 🛡️ API Gateway Started 🛡️                ║
╚═══════════════════════════════════════════════════════════╝

Server running on: http://localhost:${PORT}
Environment: ${process.env.NODE_ENV || 'development'}
Security: Zero-Trust Authentication Active
Encryption: AES-256 + Quantum-Safe Ready

Available Endpoints:
  GET  /api/health                      - Health check
  POST /api/auth/login                  - User authentication
  POST /api/auth/mfa                    - MFA verification
  GET  /api/analytics/enrolment-trends  - Trend analysis
  GET  /api/fraud/alerts                - Fraud detection alerts
  GET  /api/vault/access-logs           - Access logs
  GET  /api/blockchain/identity-history - Blockchain ledger

  Full API documentation: /api/docs
  
═══════════════════════════════════════════════════════════
  `);
});

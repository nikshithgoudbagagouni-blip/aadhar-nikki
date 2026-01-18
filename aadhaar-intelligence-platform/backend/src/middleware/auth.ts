import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { tokenizationService } from '../utils/tokenization';

export interface AuthenticatedRequest extends Express.Request {
  user?: {
    userId: string;
    serviceId: string;
    permissions: string[];
    deviceFingerprint: string;
  };
  auditLog?: {
    timestamp: string;
    userId: string;
    action: string;
    status: string;
  };
}

/**
 * Zero Trust Authentication Middleware
 * Validates every request with multiple security checks
 */

export const zeroTrustAuth = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Unauthorized: Missing or invalid authorization header',
      });
    }

    const encryptedToken = authHeader.substring(7);
    const payload = tokenizationService.verifyToken(encryptedToken);

    if (!payload) {
      return res.status(401).json({
        error: 'Unauthorized: Invalid token',
      });
    }

    // Check token expiry
    if (tokenizationService.isTokenExpired(payload)) {
      return res.status(401).json({
        error: 'Unauthorized: Token expired',
      });
    }

    // Verify device fingerprint consistency
    const clientDeviceFingerprint = req.headers['x-device-fingerprint'];
    if (clientDeviceFingerprint !== payload.deviceFingerprint) {
      return res.status(403).json({
        error: 'Forbidden: Device fingerprint mismatch',
      });
    }

    // Attach user info to request
    req.user = {
      userId: payload.userId,
      serviceId: payload.serviceId,
      permissions: payload.permissions,
      deviceFingerprint: payload.deviceFingerprint,
    };

    // Create audit log entry
    req.auditLog = {
      timestamp: new Date().toISOString(),
      userId: payload.userId,
      action: `${req.method} ${req.path}`,
      status: 'authenticated',
    };

    next();
  } catch (error) {
    console.error('Authentication error:', error);
    return res.status(500).json({
      error: 'Authentication failed',
    });
  }
};

/**
 * Permission-based access control
 */
export const checkPermission = (requiredPermission: string) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user || !req.user.permissions.includes(requiredPermission)) {
      return res.status(403).json({
        error: `Forbidden: Missing permission "${requiredPermission}"`,
      });
    }
    next();
  };
};

/**
 * Rate limiting middleware
 */
export const rateLimitMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  // Rate limiting logic here
  next();
};

/**
 * Audit logging middleware
 */
export const auditLoggingMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  // Log to audit database after response
  const originalJson = res.json;
  res.json = function(data) {
    if (req.auditLog) {
      req.auditLog.status = res.statusCode >= 400 ? 'failed' : 'success';
      // TODO: Send to audit database
      console.log('[AUDIT]', JSON.stringify(req.auditLog));
    }
    return originalJson.call(this, data);
  };
  next();
};

/**
 * Security headers middleware
 */
export const securityHeadersMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('Content-Security-Policy', "default-src 'self'");
  next();
};

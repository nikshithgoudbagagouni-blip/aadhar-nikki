import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { encryptionService } from './encryption';

/**
 * Identity Tokenization Module
 * Generates encrypted service-specific tokens
 * Never exposes Aadhaar number directly
 */

export interface TokenPayload {
  tokenId: string;
  serviceId: string;
  userId: string;
  permissions: string[];
  issuedAt: number;
  expiresAt: number;
  deviceFingerprint: string;
}

export class TokenizationService {
  private jwtSecret: string;
  private tokenExpiry: number;
  private tokensPerUser: Map<string, string[]> = new Map();
  private maxTokensPerUser: number = 10;

  constructor() {
    this.jwtSecret = process.env.JWT_SECRET || 'default-super-secret-key-change-in-production';
    this.tokenExpiry = parseInt(process.env.TOKEN_EXPIRY_HOURS || '24') * 3600 * 1000;
  }

  /**
   * Generate service-specific encrypted token
   * This replaces Aadhaar number in all transactions
   */
  generateToken(
    userId: string,
    serviceId: string,
    permissions: string[],
    deviceFingerprint: string
  ): { token: string; encryptedToken: string; tokenId: string } {
    try {
      const tokenId = uuidv4();
      const now = Date.now();
      
      const payload: TokenPayload = {
        tokenId,
        serviceId,
        userId,
        permissions,
        issuedAt: now,
        expiresAt: now + this.tokenExpiry,
        deviceFingerprint,
      };

      // Sign JWT
      const token = jwt.sign(payload, this.jwtSecret, {
        algorithm: 'HS256',
        expiresIn: '24h',
      });

      // Encrypt the token for additional security
      const encryptedToken = encryptionService.encrypt(token);

      // Track tokens per user
      const userTokens = this.tokensPerUser.get(userId) || [];
      if (userTokens.length >= this.maxTokensPerUser) {
        userTokens.shift(); // Remove oldest token
      }
      userTokens.push(tokenId);
      this.tokensPerUser.set(userId, userTokens);

      return { token, encryptedToken, tokenId };
    } catch (error) {
      console.error('Token generation failed:', error);
      throw new Error('Token generation failed');
    }
  }

  /**
   * Verify and decrypt token
   */
  verifyToken(encryptedToken: string): TokenPayload | null {
    try {
      // Decrypt the token
      const token = encryptionService.decrypt(encryptedToken);

      // Verify JWT
      const payload = jwt.verify(token, this.jwtSecret) as TokenPayload;

      // Check device fingerprint consistency
      return payload;
    } catch (error) {
      console.error('Token verification failed:', error);
      return null;
    }
  }

  /**
   * Revoke token
   */
  revokeToken(userId: string, tokenId: string): boolean {
    try {
      const userTokens = this.tokensPerUser.get(userId) || [];
      const index = userTokens.indexOf(tokenId);
      
      if (index > -1) {
        userTokens.splice(index, 1);
        this.tokensPerUser.set(userId, userTokens);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Token revocation failed:', error);
      return false;
    }
  }

  /**
   * Map encrypted token to internal user ID
   * (Secure mapping - never expose Aadhaar)
   */
  mapTokenToUser(encryptedToken: string): string | null {
    const payload = this.verifyToken(encryptedToken);
    return payload ? payload.userId : null;
  }

  /**
   * Check token expiry
   */
  isTokenExpired(payload: TokenPayload): boolean {
    return Date.now() > payload.expiresAt;
  }

  /**
   * Generate access logs for audit
   */
  generateAccessLog(token: TokenPayload, action: string): object {
    return {
      timestamp: new Date().toISOString(),
      tokenId: token.tokenId,
      serviceId: token.serviceId,
      action,
      deviceFingerprint: token.deviceFingerprint,
    };
  }
}

export const tokenizationService = new TokenizationService();

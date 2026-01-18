import crypto from 'crypto';
import CryptoJS from 'crypto-js';

/**
 * Encryption Module - AES-256 Encryption
 * Zero-plaintext Aadhaar storage with HSM-ready key management
 */

const ENCRYPTION_ALGORITHM = 'aes-256-cbc';

export class EncryptionService {
  private encryptionKey: Buffer;
  private encryptionIV: Buffer;

  constructor() {
    const key = process.env.ENCRYPTION_KEY || '12345678901234567890123456789012';
    const iv = process.env.ENCRYPTION_IV || '1234567890123456';
    
    this.encryptionKey = Buffer.from(key, 'hex');
    this.encryptionIV = Buffer.from(iv, 'hex');
  }

  /**
   * Encrypt sensitive data (AES-256-CBC)
   */
  encrypt(data: string): string {
    try {
      const cipher = crypto.createCipheriv(
        ENCRYPTION_ALGORITHM,
        this.encryptionKey,
        this.encryptionIV
      );
      
      let encrypted = cipher.update(data, 'utf-8', 'hex');
      encrypted += cipher.final('hex');
      
      return encrypted;
    } catch (error) {
      console.error('Encryption failed:', error);
      throw new Error('Encryption failed');
    }
  }

  /**
   * Decrypt sensitive data
   */
  decrypt(encryptedData: string): string {
    try {
      const decipher = crypto.createDecipheriv(
        ENCRYPTION_ALGORITHM,
        this.encryptionKey,
        this.encryptionIV
      );
      
      let decrypted = decipher.update(encryptedData, 'hex', 'utf-8');
      decrypted += decipher.final('utf-8');
      
      return decrypted;
    } catch (error) {
      console.error('Decryption failed:', error);
      throw new Error('Decryption failed');
    }
  }

  /**
   * Hash data using SHA-256 (for verification)
   */
  hash(data: string): string {
    return CryptoJS.SHA256(data).toString();
  }

  /**
   * Generate random token
   */
  generateToken(length: number = 32): string {
    return crypto.randomBytes(length).toString('hex');
  }

  /**
   * Verify data integrity using HMAC
   */
  createHMAC(data: string, secret: string): string {
    return crypto
      .createHmac('sha256', secret)
      .update(data)
      .digest('hex');
  }

  /**
   * Verify HMAC signature
   */
  verifyHMAC(data: string, signature: string, secret: string): boolean {
    const expectedSignature = this.createHMAC(data, secret);
    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );
  }
}

export const encryptionService = new EncryptionService();

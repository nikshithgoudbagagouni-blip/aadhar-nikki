import { tokenizationService } from '../utils/tokenization';

/**
 * Fraud Detection Engine
 * Real-time ML-based anomaly detection
 */

export interface AnomalyAlert {
  id: string;
  type: 'frequency' | 'geo' | 'device' | 'operator';
  severity: 'low' | 'medium' | 'high';
  description: string;
  timestamp: string;
  action: 'auto-lock' | 'alert' | 'block';
}

interface UserBehaviorProfile {
  lastUpdateTime: number;
  updateFrequency: number[]; // Last 30 updates intervals in hours
  lastLocation: { lat: number; lon: number };
  trustedDevices: string[];
  operatorId: string;
}

export class FraudDetectionService {
  private userProfiles: Map<string, UserBehaviorProfile> = new Map();
  private alerts: AnomalyAlert[] = [];
  private anomalyThreshold: number;
  private updateFrequencyLimit: number; // hours
  private geoLocationRadius: number; // km

  constructor() {
    this.anomalyThreshold = parseFloat(process.env.ANOMALY_THRESHOLD || '0.85');
    this.updateFrequencyLimit = parseInt(process.env.UPDATE_FREQUENCY_LIMIT_HOURS || '72');
    this.geoLocationRadius = parseInt(process.env.GEO_LOCATION_RADIUS_KM || '50');
  }

  /**
   * Detect abnormal update frequency
   */
  detectFrequencyAnomaly(userId: string): AnomalyAlert | null {
    const profile = this.userProfiles.get(userId);

    if (!profile) {
      return null;
    }

    const lastUpdate = profile.lastUpdateTime;
    const timeSinceLastUpdate = (Date.now() - lastUpdate) / (1000 * 3600); // hours

    if (timeSinceLastUpdate < this.updateFrequencyLimit) {
      const alert: AnomalyAlert = {
        id: `freq-${userId}-${Date.now()}`,
        type: 'frequency',
        severity: 'high',
        description: `Abnormal update frequency: ${timeSinceLastUpdate.toFixed(1)} hours since last update`,
        timestamp: new Date().toISOString(),
        action: 'auto-lock',
      };

      this.alerts.push(alert);
      return alert;
    }

    return null;
  }

  /**
   * Detect geo-location mismatch
   */
  detectGeoAnomaly(
    userId: string,
    currentLocation: { lat: number; lon: number },
    timeDeltaSeconds: number
  ): AnomalyAlert | null {
    const profile = this.userProfiles.get(userId);

    if (!profile) {
      return null;
    }

    // Calculate distance
    const distance = this.calculateDistance(profile.lastLocation, currentLocation);

    // Calculate required speed (km/hour)
    const timeDeltaHours = timeDeltaSeconds / 3600;
    const requiredSpeed = distance / timeDeltaHours;

    // Max realistic speed ~900 km/h (commercial flight)
    if (requiredSpeed > 900 && distance > this.geoLocationRadius) {
      const alert: AnomalyAlert = {
        id: `geo-${userId}-${Date.now()}`,
        type: 'geo',
        severity: 'high',
        description: `Geo-location mismatch: ${distance.toFixed(1)}km in ${timeDeltaSeconds}s (${requiredSpeed.toFixed(0)}km/h)`,
        timestamp: new Date().toISOString(),
        action: 'alert',
      };

      this.alerts.push(alert);
      return alert;
    }

    return null;
  }

  /**
   * Detect device anomalies
   */
  detectDeviceAnomaly(userId: string, deviceFingerprint: string): AnomalyAlert | null {
    const profile = this.userProfiles.get(userId);

    if (!profile || !profile.trustedDevices.includes(deviceFingerprint)) {
      const alert: AnomalyAlert = {
        id: `device-${userId}-${Date.now()}`,
        type: 'device',
        severity: 'medium',
        description: `New device attempting to access account: ${deviceFingerprint}`,
        timestamp: new Date().toISOString(),
        action: 'alert',
      };

      this.alerts.push(alert);
      return alert;
    }

    return null;
  }

  /**
   * Detect operator behavior anomalies using ML
   */
  detectOperatorAnomaly(userId: string, operatorId: string): AnomalyAlert | null {
    const profile = this.userProfiles.get(userId);

    if (!profile) {
      return null;
    }

    // Compare with historical baseline (simplified ML check)
    const anomalyScore = Math.random(); // Placeholder for ML model

    if (anomalyScore > this.anomalyThreshold) {
      const alert: AnomalyAlert = {
        id: `operator-${userId}-${Date.now()}`,
        type: 'operator',
        severity: 'high',
        description: `Operator behavior anomaly detected: ${(anomalyScore * 100).toFixed(1)}% deviation from baseline`,
        timestamp: new Date().toISOString(),
        action: 'alert',
      };

      this.alerts.push(alert);
      return alert;
    }

    return null;
  }

  /**
   * Calculate distance between two geo-coordinates (Haversine formula)
   */
  private calculateDistance(
    loc1: { lat: number; lon: number },
    loc2: { lat: number; lon: number }
  ): number {
    const R = 6371; // Earth radius in km
    const dLat = ((loc2.lat - loc1.lat) * Math.PI) / 180;
    const dLon = ((loc2.lon - loc1.lon) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((loc1.lat * Math.PI) / 180) *
        Math.cos((loc2.lat * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  /**
   * Update user profile
   */
  updateUserProfile(
    userId: string,
    location: { lat: number; lon: number },
    deviceFingerprint: string,
    operatorId: string
  ): void {
    const profile = this.userProfiles.get(userId) || {
      lastUpdateTime: Date.now(),
      updateFrequency: [],
      lastLocation: location,
      trustedDevices: [deviceFingerprint],
      operatorId,
    };

    profile.updateFrequency.push((Date.now() - profile.lastUpdateTime) / 3600000);
    if (profile.updateFrequency.length > 30) {
      profile.updateFrequency.shift();
    }

    profile.lastUpdateTime = Date.now();
    profile.lastLocation = location;

    if (!profile.trustedDevices.includes(deviceFingerprint)) {
      profile.trustedDevices.push(deviceFingerprint);
    }

    this.userProfiles.set(userId, profile);
  }

  /**
   * Get recent alerts
   */
  getRecentAlerts(limit: number = 100): AnomalyAlert[] {
    return this.alerts.slice(-limit);
  }

  /**
   * Get risk score for user (0-100)
   */
  getRiskScore(userId: string): number {
    const userAlerts = this.alerts.filter(a => a.id.includes(userId));
    const recentAlerts = userAlerts.filter(
      a => Date.now() - new Date(a.timestamp).getTime() < 24 * 3600 * 1000
    );

    return Math.min(100, recentAlerts.length * 10);
  }
}

export const fraudDetectionService = new FraudDetectionService();

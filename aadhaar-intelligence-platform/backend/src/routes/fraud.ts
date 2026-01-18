import { Router, Response } from 'express';
import { tokenizationService } from '../utils/tokenization';
import { fraudDetectionService } from '../services/fraud-detection';
import { AuthenticatedRequest } from '../middleware/auth';

export const fraudRouter = Router();

/**
 * GET /api/fraud/alerts
 * Get all fraud detection alerts
 */
fraudRouter.get('/alerts', (req: AuthenticatedRequest, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 100;
    const alerts = fraudDetectionService.getRecentAlerts(limit);

    res.json({
      success: true,
      data: {
        alerts,
        total: alerts.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch alerts',
    });
  }
});

/**
 * POST /api/fraud/report-anomaly
 * Report a potential anomaly
 */
fraudRouter.post('/report-anomaly', (req: AuthenticatedRequest, res: Response) => {
  try {
    const { location, deviceFingerprint, operatorId } = req.body;

    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    // Update user profile
    fraudDetectionService.updateUserProfile(
      req.user.userId,
      location,
      deviceFingerprint,
      operatorId
    );

    // Check for frequency anomaly
    const frequencyAlert = fraudDetectionService.detectFrequencyAnomaly(req.user.userId);

    // Check for device anomaly
    const deviceAlert = fraudDetectionService.detectDeviceAnomaly(
      req.user.userId,
      deviceFingerprint
    );

    const alerts = [frequencyAlert, deviceAlert].filter(Boolean);

    res.json({
      success: true,
      message: 'Anomaly report processed',
      data: {
        alerts,
        riskScore: fraudDetectionService.getRiskScore(req.user.userId),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to report anomaly',
    });
  }
});

/**
 * GET /api/fraud/risk-score/:token
 * Get risk score for identity token
 */
fraudRouter.get('/risk-score/:token', (req: AuthenticatedRequest, res: Response) => {
  try {
    const { token } = req.params;
    const userId = tokenizationService.mapTokenToUser(token);

    if (!userId) {
      return res.status(404).json({
        success: false,
        error: 'Token not found',
      });
    }

    const riskScore = fraudDetectionService.getRiskScore(userId);

    res.json({
      success: true,
      data: {
        token: `****${token.slice(-4)}`,
        riskScore,
        severity: riskScore > 70 ? 'high' : riskScore > 40 ? 'medium' : 'low',
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get risk score',
    });
  }
});

/**
 * POST /api/fraud/geo-check
 * Check geo-location anomalies
 */
fraudRouter.post('/geo-check', (req: AuthenticatedRequest, res: Response) => {
  try {
    const { location, timeDeltaSeconds } = req.body;

    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    const geoAlert = fraudDetectionService.detectGeoAnomaly(
      req.user.userId,
      location,
      timeDeltaSeconds
    );

    res.json({
      success: true,
      data: {
        alert: geoAlert,
        status: geoAlert ? 'ANOMALY_DETECTED' : 'NORMAL',
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Geo-check failed',
    });
  }
});

import { Router, Response } from 'express';
import { trendAnalysisService } from '../services/trend-analysis';
import { AuthenticatedRequest } from '../middleware/auth';

export const analyticsRouter = Router();

/**
 * GET /api/analytics/enrolment-trends
 * Get Aadhaar enrolment trends
 */
analyticsRouter.get('/enrolment-trends', (req: AuthenticatedRequest, res: Response) => {
  try {
    const months = parseInt(req.query.months as string) || 6;
    const trends = trendAnalysisService.getEnrolmentTrends(months);

    res.json({
      success: true,
      data: {
        trends,
        totalPeriods: trends.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch trends',
    });
  }
});

/**
 * GET /api/analytics/regional-distribution
 * Get regional analysis
 */
analyticsRouter.get('/regional-distribution', (req: AuthenticatedRequest, res: Response) => {
  try {
    const regionalData = trendAnalysisService.getRegionalAnalysis();

    res.json({
      success: true,
      data: {
        regions: regionalData,
        total: regionalData.reduce((sum, r) => sum + r.population, 0),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch regional data',
    });
  }
});

/**
 * GET /api/analytics/demographic-analysis
 * Get demographic breakdown
 */
analyticsRouter.get('/demographic-analysis', (req: AuthenticatedRequest, res: Response) => {
  try {
    const demographics = trendAnalysisService.getDemographicAnalysis();

    res.json({
      success: true,
      data: {
        demographics,
        totalPopulation: demographics.reduce((sum, d) => sum + d.total, 0),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch demographic data',
    });
  }
});

/**
 * GET /api/analytics/predictions
 * Get future demand predictions
 */
analyticsRouter.get('/predictions', (req: AuthenticatedRequest, res: Response) => {
  try {
    const months = parseInt(req.query.months as string) || 12;
    const predictions = trendAnalysisService.predictFutureDemand(months);

    res.json({
      success: true,
      data: {
        predictions,
        model: 'Linear Regression with 5% monthly growth',
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to generate predictions',
    });
  }
});

/**
 * GET /api/analytics/migration-patterns
 * Analyze migration patterns
 */
analyticsRouter.get('/migration-patterns', (req: AuthenticatedRequest, res: Response) => {
  try {
    const patterns = trendAnalysisService.analyzeMigrationPatterns();

    res.json({
      success: true,
      data: patterns,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch migration patterns',
    });
  }
});

/**
 * GET /api/analytics/infrastructure-demand
 * Calculate infrastructure requirements
 */
analyticsRouter.get('/infrastructure-demand', (req: AuthenticatedRequest, res: Response) => {
  try {
    const demand = trendAnalysisService.calculateInfrastructureDemand();

    res.json({
      success: true,
      data: demand,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to calculate infrastructure demand',
    });
  }
});

/**
 * GET /api/analytics/service-adoption
 * Get service adoption rates
 */
analyticsRouter.get('/service-adoption', (req: AuthenticatedRequest, res: Response) => {
  try {
    const adoption = trendAnalysisService.getServiceAdoption();

    res.json({
      success: true,
      data: adoption,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch adoption rates',
    });
  }
});

/**
 * GET /api/analytics/update-patterns
 * Get update patterns analysis
 */
analyticsRouter.get('/update-patterns', (req: AuthenticatedRequest, res: Response) => {
  try {
    const patterns = trendAnalysisService.analyzeUpdatePatterns();

    res.json({
      success: true,
      data: patterns,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch update patterns',
    });
  }
});

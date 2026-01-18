/**
 * Trend Analysis Service
 * Analyzes Aadhaar enrolment and update patterns
 */

export interface TrendData {
  month: string;
  enrolments: number;
  updates: number;
  requests: number;
}

export interface RegionalAnalysis {
  region: string;
  population: number;
  enrolmentRate: number;
  updateFrequency: number;
  adoption: number;
}

export interface DemographicAnalysis {
  ageGroup: string;
  male: number;
  female: number;
  others: number;
  total: number;
}

export class TrendAnalysisService {
  private trendData: TrendData[] = [];
  private regionalData: RegionalAnalysis[] = [];
  private demographicData: DemographicAnalysis[] = [];

  /**
   * Initialize with sample data
   */
  constructor() {
    this.initializeSampleData();
  }

  /**
   * Initialize sample trend data
   */
  private initializeSampleData(): void {
    this.trendData = [
      { month: 'Jan', enrolments: 4000, updates: 2400, requests: 2200 },
      { month: 'Feb', enrolments: 3000, updates: 1398, requests: 2210 },
      { month: 'Mar', enrolments: 2000, updates: 9800, requests: 2290 },
      { month: 'Apr', enrolments: 2780, updates: 3908, requests: 2000 },
      { month: 'May', enrolments: 1890, updates: 4800, requests: 2181 },
      { month: 'Jun', enrolments: 2390, updates: 3800, requests: 2500 },
    ];

    this.regionalData = [
      {
        region: 'North',
        population: 45000000,
        enrolmentRate: 98.5,
        updateFrequency: 24,
        adoption: 95,
      },
      {
        region: 'South',
        population: 35000000,
        enrolmentRate: 99.2,
        updateFrequency: 20,
        adoption: 98,
      },
      {
        region: 'East',
        population: 30000000,
        enrolmentRate: 96.8,
        updateFrequency: 28,
        adoption: 92,
      },
      {
        region: 'West',
        population: 40000000,
        enrolmentRate: 99.1,
        updateFrequency: 18,
        adoption: 97,
      },
    ];

    this.demographicData = [
      { ageGroup: '0-18', male: 5000000, female: 4800000, others: 50000, total: 9850000 },
      { ageGroup: '18-35', male: 15000000, female: 14500000, others: 200000, total: 29700000 },
      { ageGroup: '35-60', male: 14000000, female: 13500000, others: 150000, total: 27650000 },
      { ageGroup: '60+', male: 6000000, female: 6500000, others: 100000, total: 12600000 },
    ];
  }

  /**
   * Get enrolment trends
   */
  getEnrolmentTrends(months: number = 6): TrendData[] {
    return this.trendData.slice(-months);
  }

  /**
   * Get regional analysis
   */
  getRegionalAnalysis(): RegionalAnalysis[] {
    return this.regionalData;
  }

  /**
   * Get demographic breakdown
   */
  getDemographicAnalysis(): DemographicAnalysis[] {
    return this.demographicData;
  }

  /**
   * Predict future demand
   */
  predictFutureDemand(months: number = 12): { month: number; predictedRequests: number }[] {
    const predictions = [];
    const avgGrowth = 1.05; // 5% monthly growth

    const lastRequest = this.trendData[this.trendData.length - 1].requests;

    for (let i = 1; i <= months; i++) {
      predictions.push({
        month: i,
        predictedRequests: Math.round(lastRequest * Math.pow(avgGrowth, i)),
      });
    }

    return predictions;
  }

  /**
   * Analyze migration patterns
   */
  analyzeMigrationPatterns(): object {
    return {
      internalMigration: {
        ruralToUrban: 15.2,
        urbanToRural: 3.1,
        interRegional: 8.5,
      },
      addressUpdateFrequency: {
        monthly: 45,
        quarterly: 35,
        annual: 20,
      },
      hotspots: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune'],
    };
  }

  /**
   * Calculate infrastructure demand forecast
   */
  calculateInfrastructureDemand(): object {
    return {
      enrolmentCentres: {
        required: 2500,
        existing: 2100,
        additional: 400,
      },
      dataCapacity: {
        currentUsage: 85,
        projectedUsage: 92,
        upgradeNeeded: true,
      },
      bandwidthRequirements: {
        current: 500, // Mbps
        projected: 850, // Mbps
      },
    };
  }

  /**
   * Get adoption rates by service
   */
  getServiceAdoption(): object {
    return {
      banking: 92,
      healthcare: 87,
      education: 85,
      transport: 78,
      government: 95,
      private: 64,
    };
  }

  /**
   * Analyze update patterns
   */
  analyzeUpdatePatterns(): object {
    return {
      addressUpdates: 42,
      phoneUpdates: 28,
      emailUpdates: 18,
      biometricUpdates: 8,
      nameUpdates: 4,
    };
  }
}

export const trendAnalysisService = new TrendAnalysisService();

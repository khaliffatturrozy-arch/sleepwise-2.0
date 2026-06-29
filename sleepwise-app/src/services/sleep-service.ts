export interface SleepScore {
  overall: number;
  quality: number;
  duration: number;
  recovery: number;
  consistency: number;
}

export interface MorningBrief {
  score: SleepScore;
  narrative: string;
  recommendations: string[];
  metrics: MetricSnapshot;
}

/** @deprecated Use MetricSnapshot from shared types */
export interface MetricSnapshot {
  id: string;
  userId: string;
  date: string;
  bedtime: string;
  wakeTime: string;
  totalSleepMinutes: number;
  sleepLatencyMinutes: number;
  wakeAfterSleepOnset: number;
  sleepEfficiency: number;
  deepSleepMinutes: number;
  lightSleepMinutes: number;
  remSleepMinutes: number;
  heartRateVariability?: number;
  restingHeartRate?: number;
  respiratoryRate?: number;
  movementIndex?: number;
  temperatureDeviation?: number;
  source: string;
}

export interface BaselineData {
  userId: string;
  averageSleepDuration: number;
  averageSleepLatency: number;
  averageSleepEfficiency: number;
  averageDeepSleepPercent: number;
  averageRemSleepPercent: number;
  averageHrv: number | null;
  averageRestingHeartRate: number | null;
  dateRange: { start: string; end: string };
}

export class SleepService {
  async getNightMetrics(userId: string, date: string): Promise<MetricSnapshot> {
    void userId;
    void date;
    throw new Error('TODO: implement getNightMetrics');
  }

  async getBaseline(userId: string): Promise<BaselineData> {
    void userId;
    throw new Error('TODO: implement getBaseline');
  }

  async getScore(userId: string, date: string): Promise<SleepScore> {
    void userId;
    void date;
    throw new Error('TODO: implement getScore');
  }

  async saveNightMetrics(userId: string, metrics: MetricSnapshot): Promise<void> {
    void userId;
    void metrics;
    throw new Error('TODO: implement saveNightMetrics');
  }

  async getMorningBrief(userId: string, date: string): Promise<MorningBrief> {
    void userId;
    void date;
    throw new Error('TODO: implement getMorningBrief');
  }
}

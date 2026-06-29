/**
 * Core shared engine types for the SleepWise health intelligence platform.
 */

/**
 * Generic engine interface that all engines implement.
 * @template TInput - The input type for the engine
 * @template TOutput - The output type for the engine
 */
export interface Engine<TInput, TOutput> {
  name: string;
  version: string;
  execute(input: TInput): Promise<TOutput>;
  validate?(input: TInput): ValidationResult;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
}

export type DomainType =
  | 'sleep_architecture'
  | 'sleep_quality'
  | 'circadian_rhythm'
  | 'cardiovascular'
  | 'respiratory'
  | 'autonomic_nervous_system'
  | 'cognitive'
  | 'behavioral'
  | 'environmental'
  | 'nutrition'
  | 'exercise'
  | 'mental_health'
  | 'medication'
  | 'other';

export type MetricUnit =
  | 'minutes'
  | 'hours'
  | 'percent'
  | 'bpm'
  | 'breaths_per_minute'
  | 'count'
  | 'score'
  | 'milliseconds'
  | 'degrees_celsius'
  | 'mmhg'
  | 'spo2_percent'
  | 'hz'
  | 'index'
  | 'binary';

export type EvidenceLevel = 'High' | 'Moderate' | 'Emerging';

export type RiskLevel = 'low' | 'moderate' | 'high' | 'critical';

export interface MetricSnapshot {
  userId: string;
  date: string;
  metrics: {
    metricId: string;
    name: string;
    value: number;
    unit: MetricUnit;
    timestamp: string;
  }[];
}

export interface UserContext {
  userId: string;
  age: number;
  sex: 'male' | 'female' | 'other';
  historyLength: number;
  timeOfDay: string;
  dayOfWeek: string;
}

export interface DateRange {
  startDate: string;
  endDate: string;
}

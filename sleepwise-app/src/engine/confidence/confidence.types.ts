/**
 * Confidence Engine types for the SleepWise health intelligence platform.
 * Defines data quality metrics and confidence scoring structures.
 */

export interface DataQualityMetrics {
  completeness: number;
  consistency: number;
  recency: number;
  signalQuality: number;
}

export interface ConfidenceInput {
  dataQuality: DataQualityMetrics;
  userHistoryLength: number;
  evidenceStrength: number;
  ruleMatchAccuracy: number;
  aiConfidence?: number;
}

export interface ConfidenceThresholds {
  display: boolean;
  requiresDisclaimer: boolean;
  requiresReview: boolean;
}

export interface ConfidenceOutput {
  overallConfidence: number;
  thresholds: ConfidenceThresholds;
  contributingFactors: Record<string, number>;
}

/**
 * Risk Engine types for the SleepWise health intelligence platform.
 * Defines assessment results, user history, risk factors, and risk evaluation structures.
 */

import { MetricSnapshot, RiskLevel, EvidenceLevel } from '@/engine/types';

export interface AssessmentResult {
  assessmentId: string;
  type: string;
  score: number;
  severity: 'low' | 'moderate' | 'high' | 'critical';
  completedAt: string;
  answers: Record<string, unknown>;
}

export interface UserHistory {
  userId: string;
  totalAssessments: number;
  previousRisks: RiskLevel[];
  durationDays: number;
}

export interface RiskFactor {
  factorId: string;
  name: string;
  description: string;
  contribution: number;
  evidenceStrength: EvidenceLevel;
}

export interface RiskInput {
  assessments: AssessmentResult[];
  metrics: MetricSnapshot[];
  userHistory: UserHistory;
}

export interface RiskOutput {
  riskLevel: RiskLevel;
  riskFactors: RiskFactor[];
  referralRecommended: boolean;
  disclaimerText: string;
}

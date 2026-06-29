/**
 * Recommendation Engine types for the SleepWise health intelligence platform.
 * Defines recommendation definitions, user history, and recommendation evaluation structures.
 */

import { MetricSnapshot, UserContext, EvidenceLevel } from '@/engine/types';
import { RuleResult } from '@/engine/rule/rule.types';

export interface RecommendationDefinition {
  recommendationId: string;
  title: string;
  category: string;
  description: string;
  evidenceStrength: EvidenceLevel;
  conditionsForTriggering: string[];
  cooldownDays: number;
  maxFrequency: number;
}

export interface RecommendationHistory {
  userId: string;
  acknowledgedRecs: string[];
  dismissedRecs: string[];
  lastShown: string;
  totalShown: number;
}

export interface RecommendationInput {
  userId: string;
  date: string;
  metrics: MetricSnapshot;
  triggeredRules: RuleResult[];
  userHistory: RecommendationHistory;
  context: UserContext;
}

export interface Recommendation {
  recommendationId: string;
  title: string;
  category: string;
  description: string;
  evidenceLevel: EvidenceLevel;
  priority: number;
}

export interface RecommendationOutput {
  primary: Recommendation;
  alternatives: Recommendation[];
  explanation: string;
  evidenceLevel: EvidenceLevel;
}

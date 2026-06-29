/**
 * Rule Engine types for the SleepWise health intelligence platform.
 * Defines the structure of rules, conditions, and evaluation results.
 */

import { MetricSnapshot, UserContext, DomainType, EvidenceLevel } from '@/engine/types';

export interface RuleDefinition {
  ruleId: string;
  name: string;
  domain: DomainType;
  conditions: Condition[];
  priority: number;
  action: RuleAction;
  evidenceIds: string[];
  cooldownHours: number;
}

export interface Condition {
  variableId: string;
  operator: 'eq' | 'gt' | 'gte' | 'lt' | 'lte' | 'between' | 'in';
  value: any;
  value2?: any;
}

export type RuleAction = 'alert' | 'recommendation' | 'knowledge_retrieval' | 'clinical_referral' | 'notification';

export interface RuleInput {
  userId: string;
  date: string;
  metrics: MetricSnapshot;
  context: UserContext;
}

export interface RuleResult {
  ruleId: string;
  name: string;
  triggered: boolean;
  confidence: number;
  evaluatedAt: string;
}

export interface RuleOutput {
  triggeredRules: RuleResult[];
  evaluationTime: number;
}

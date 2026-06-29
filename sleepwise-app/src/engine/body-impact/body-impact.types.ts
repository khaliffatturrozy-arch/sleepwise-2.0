/**
 * Body Impact Engine types for the SleepWise health intelligence platform.
 * Defines body systems, system impacts, and domain assessment structures.
 */

import { MetricSnapshot, BaselineData } from '@/engine/clinical-reasoning/clinical-reasoning.types';

export interface BodySystem {
  systemId: string;
  name: string;
  description: string;
  relatedVariables: string[];
  iconName: string;
}

export interface SystemImpact {
  systemId: string;
  impactLevel: 'none' | 'mild' | 'moderate' | 'severe';
  affectedMetrics: string[];
  description: string;
  confidence: number;
}

export interface DomainAssessment {
  domainId: string;
  score: number;
  severity: 'none' | 'mild' | 'moderate' | 'severe';
}

export interface BodyImpactInput {
  metrics: MetricSnapshot;
  userBaselines: BaselineData;
  domains: DomainAssessment[];
}

export interface BodyImpactOutput {
  affectedSystems: BodySystem[];
  impactMap: SystemImpact[];
  primaryConcern: string;
}

/**
 * Narrative Engine types for the SleepWise health intelligence platform.
 * Defines narrative generation preferences, inputs, and output formats.
 */

import { MetricSnapshot, UserContext, EvidenceLevel } from '@/engine/types';
import { ClinicalInterpretation } from '@/engine/clinical-reasoning/clinical-reasoning.types';

export type NarrativeStyle = 'morning-brief' | 'recommendation' | 'evidence-explanation' | 'assessment-result' | 'weekly-summary';

export interface NarrativePreferences {
  detailLevel: 'brief' | 'standard' | 'detailed';
  includeData: boolean;
  tone: 'warm' | 'clinical' | 'motivational';
}

export interface Recommendation {
  recommendationId: string;
  title: string;
  category: string;
  description: string;
  evidenceLevel: EvidenceLevel;
  priority: number;
}

export interface NarrativeInput {
  metrics: MetricSnapshot;
  interpretations: ClinicalInterpretation[];
  recommendations: Recommendation[];
  userContext: UserContext;
}

export interface NarrativeOutput {
  morningInsight: string;
  recommendationText: string;
  evidenceNote?: string;
  readingTime: number;
}

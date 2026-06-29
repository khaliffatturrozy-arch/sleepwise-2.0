/**
 * Clinical Reasoning Engine types for the SleepWise health intelligence platform.
 * Defines thresholds, baselines, interpretations, and clinical alerts.
 */

import { MetricSnapshot } from '@/engine/types';

export interface ClinicalThreshold {
  variableId: string;
  normalRange: {
    min: number;
    max: number;
  };
  warningThresholds: {
    min: number;
    max: number;
  };
  criticalThresholds: {
    min: number;
    max: number;
  };
}

export interface BaselineData {
  userId: string;
  averages: Record<string, number>;
  stdDevs: Record<string, number>;
  dataPoints: number;
}

export interface ClinicalInterpretation {
  variableId: string;
  observedValue: number;
  significance: 'normal' | 'borderline' | 'abnormal' | 'critical';
  narrative: string;
  confidence: number;
  evidenceIds: string[];
}

export interface ClinicalAlert {
  alertId: string;
  severity: 'info' | 'warning' | 'critical';
  message: string;
  variableIds: string[];
  timestamp: string;
}

export interface ClinicalReasoningInput {
  metrics: MetricSnapshot;
  userBaselines: BaselineData;
  thresholds: ClinicalThreshold[];
}

export interface ClinicalReasoningOutput {
  interpretations: ClinicalInterpretation[];
  alerts: ClinicalAlert[];
  confidence: number;
}

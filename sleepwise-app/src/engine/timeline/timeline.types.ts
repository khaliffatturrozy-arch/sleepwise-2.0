/**
 * Timeline Engine types for the SleepWise health intelligence platform.
 * Defines granularity, time series points, aggregates, trend lines, and timeline query structures.
 */

import { DateRange } from '@/engine/types';

export type Granularity = 'night' | 'day' | 'week' | 'month';

export interface TimeSeriesPoint {
  date: string;
  value: number;
  metricId: string;
  label?: string;
  confidence?: number;
}

export interface MetricAggregate {
  metricId: string;
  average: number;
  median: number;
  min: number;
  max: number;
  stdDev: number;
  percentiles: {
    p25: number;
    p50: number;
    p75: number;
  };
}

export interface TrendLine {
  metricId: string;
  direction: 'up' | 'down' | 'stable' | 'variable';
  slope: number;
  strength: number;
}

export interface TimelineInput {
  userId: string;
  metricIds: string[];
  range: DateRange;
  granularity: Granularity;
}

export interface TimelineOutput {
  dataPoints: TimeSeriesPoint[];
  aggregates: MetricAggregate[];
  trends: TrendLine[];
}

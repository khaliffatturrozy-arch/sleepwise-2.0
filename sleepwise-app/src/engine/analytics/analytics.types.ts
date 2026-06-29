/**
 * Analytics Engine types for the SleepWise health intelligence platform.
 * Defines analytics events, configuration, and input/output structures.
 */

export interface AnalyticsEvent {
  event: string;
  properties?: Record<string, unknown>;
  userId?: string;
  anonymousId?: string;
  timestamp: string;
}

export interface AnalyticsInput {
  event: AnalyticsEvent;
}

export type AnalyticsOutput = void;

export interface AnalyticsConfig {
  provider: string;
  batchSize: number;
  flushInterval: number;
  anonymize: boolean;
}

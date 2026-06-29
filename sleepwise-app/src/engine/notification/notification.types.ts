/**
 * Notification Engine types for the SleepWise health intelligence platform.
 * Defines notification types, contexts, scheduling, and delivery structures.
 */

export type NotificationType = 'morning_brief' | 'evening_reminder' | 'assessment_due' | 'insight_ready' | 'recommendation' | 'clinical_alert' | 'milestone' | 'system';

export interface NotificationContext {
  type: NotificationType;
  title: string;
  body: string;
  data?: Record<string, unknown>;
  priority: number;
}

export interface ScheduleConfig {
  scheduledAt: string;
  ttlMinutes: number;
  deliveryMethod: string;
}

export interface NotificationInput {
  userId: string;
  notificationType: NotificationType;
  context: NotificationContext;
  schedule?: ScheduleConfig;
}

export interface NotificationOutput {
  delivered: boolean;
  scheduledTime?: string;
  failureReason?: string;
}

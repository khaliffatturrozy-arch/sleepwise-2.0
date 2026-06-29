export type NotificationType =
  | 'morning_brief'
  | 'bedtime_reminder'
  | 'assessment_reminder'
  | 'weekly_summary'
  | 'insight_alert';

export interface NotificationPayload {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  data?: Record<string, unknown>;
  scheduledAt?: string;
}

export class NotificationService {
  async send(userId: string, notification: NotificationPayload): Promise<void> {
    void userId;
    void notification;
    throw new Error('TODO: implement send');
  }

  async schedule(
    userId: string,
    notification: NotificationPayload,
    at: Date
  ): Promise<string> {
    void userId;
    void notification;
    void at;
    throw new Error('TODO: implement schedule');
  }

  async cancel(notificationId: string): Promise<void> {
    void notificationId;
    throw new Error('TODO: implement cancel');
  }

  async getPending(userId: string): Promise<NotificationPayload[]> {
    void userId;
    throw new Error('TODO: implement getPending');
  }
}

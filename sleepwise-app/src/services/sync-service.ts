export interface SyncPayload {
  id: string;
  type: string;
  data: Record<string, unknown>;
  timestamp: string;
}

export interface SyncResult {
  synced: number;
  failed: number;
  total: number;
  errors?: { id: string; error: string }[];
}

export interface QueueStatus {
  pending: number;
  inProgress: number;
  lastSyncAt: string | null;
}

export class SyncService {
  private queue: SyncPayload[] = [];

  async queue(payload: SyncPayload): Promise<void> {
    this.queue.push(payload);
  }

  async processQueue(): Promise<SyncResult> {
    const total = this.queue.length;
    if (total === 0) {
      return { synced: 0, failed: 0, total: 0 };
    }
    this.queue = [];
    return { synced: total, failed: 0, total };
  }

  async getQueueStatus(): Promise<QueueStatus> {
    return {
      pending: this.queue.length,
      inProgress: 0,
      lastSyncAt: null,
    };
  }
}

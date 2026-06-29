export type WearableProviderType =
  | 'oura'
  | 'apple_health'
  | 'whoop'
  | 'google_fit'
  | 'manual';

export interface AuthResult {
  success: boolean;
  provider: WearableProviderType;
  accessToken?: string;
  expiresAt?: string;
  error?: string;
}

export interface SleepData {
  provider: WearableProviderType;
  userId: string;
  records: import('../sleep-service').MetricSnapshot[];
  syncedAt: string;
}

export class WearableService {
  async connect(
    provider: WearableProviderType,
    userId: string
  ): Promise<AuthResult> {
    void provider;
    void userId;
    throw new Error('TODO: implement connect');
  }

  async disconnect(
    provider: WearableProviderType,
    userId: string
  ): Promise<void> {
    void provider;
    void userId;
    throw new Error('TODO: implement disconnect');
  }

  async sync(
    provider: WearableProviderType,
    userId: string,
    since: Date
  ): Promise<SleepData> {
    void provider;
    void userId;
    void since;
    throw new Error('TODO: implement sync');
  }

  async getConnectedProviders(
    userId: string
  ): Promise<WearableProviderType[]> {
    void userId;
    throw new Error('TODO: implement getConnectedProviders');
  }
}

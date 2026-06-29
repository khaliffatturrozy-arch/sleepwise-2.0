export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  sex: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  timezone: string;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  notifications: boolean;
  locale: string;
  measurementUnits: 'metric' | 'imperial';
}

export class UserService {
  async getProfile(userId: string): Promise<UserProfile> {
    void userId;
    throw new Error('TODO: implement getProfile');
  }

  async updateProfile(userId: string, updates: Partial<UserProfile>): Promise<void> {
    void userId;
    void updates;
    throw new Error('TODO: implement updateProfile');
  }

  async getPreferences(userId: string): Promise<UserPreferences> {
    void userId;
    throw new Error('TODO: implement getPreferences');
  }

  async updatePreferences(
    userId: string,
    updates: Partial<UserPreferences>
  ): Promise<void> {
    void userId;
    void updates;
    throw new Error('TODO: implement updatePreferences');
  }
}

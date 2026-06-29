export const APP_NAME = 'SleepWise';
export const APP_VERSION = '0.1.0';
export const APP_DESCRIPTION = 'Intelligent sleep health platform';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  SLEEP: '/sleep',
  ASSESSMENTS: '/assessments',
  ASSESSMENT_DETAIL: (type: string) => `/assessments/${type}`,
  INSIGHTS: '/insights',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  KNOWLEDGE: '/knowledge',
  WEARABLES: '/wearables',
} as const;

export const API_ROUTES = {
  SLEEP_RECORDS: '/api/sleep',
  SLEEP_SCORE: (userId: string, date: string) =>
    `/api/sleep/${userId}/score?date=${date}`,
  ASSESSMENTS: '/api/assessments',
  ASSESSMENT: (type: string) => `/api/assessments/${type}`,
  USER_PROFILE: (userId: string) => `/api/users/${userId}/profile`,
  USER_PREFERENCES: (userId: string) => `/api/users/${userId}/preferences`,
  WEARABLE_CONNECT: '/api/wearable/connect',
  WEARABLE_SYNC: '/api/wearable/sync',
  KNOWLEDGE_SEARCH: '/api/knowledge/search',
  RECOMMENDATIONS: (userId: string, date: string) =>
    `/api/recommendations/${userId}?date=${date}`,
} as const;

export const STORAGE_KEYS = {
  PREFERENCES: 'sleepwise-preferences',
  OFFLINE_QUEUE: 'sleepwise-offline-queue',
  AUTH_TOKEN: 'sleepwise-auth-token',
  LAST_SYNC: 'sleepwise-last-sync',
} as const;

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_UPLOAD_SIZE = 10 * 1024 * 1024; // 10 MB
export const SESSION_DURATION = 60 * 60 * 1000; // 1 hour in ms

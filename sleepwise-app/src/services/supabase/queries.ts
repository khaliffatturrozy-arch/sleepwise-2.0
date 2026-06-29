import { createClient } from './client';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface SleepRecord {
  id: string;
  user_id: string;
  date: string;
  bedtime: string;
  wake_time: string;
  total_sleep_minutes: number;
  sleep_latency_minutes: number;
  wake_after_sleep_onset: number;
  sleep_efficiency: number;
  deep_sleep_minutes: number;
  light_sleep_minutes: number;
  rem_sleep_minutes: number;
  heart_rate_variability?: number;
  resting_heart_rate?: number;
  source: string;
  created_at?: string;
}

export interface AssessmentRecord {
  id: string;
  user_id: string;
  type: string;
  score: number;
  severity?: string;
  answers: Record<string, unknown>;
  completed_at: string;
}

export interface UserProfileRecord {
  id: string;
  name: string;
  email: string;
  age: number;
  sex: string;
  timezone: string;
  created_at?: string;
}

/* ------------------------------------------------------------------ */
/*  Sleep Queries                                                      */
/* ------------------------------------------------------------------ */

export async function getSleepRecord(
  userId: string,
  date: string
): Promise<SleepRecord | null> {
  void userId;
  void date;
  // TODO: const { data } = await createClient().from('sleep_records').select('*').eq('user_id', userId).eq('date', date).single();
  return null;
}

export async function saveSleepRecord(record: SleepRecord): Promise<void> {
  void record;
  // TODO: await createClient().from('sleep_records').upsert(record);
}

/* ------------------------------------------------------------------ */
/*  Assessment Queries                                                 */
/* ------------------------------------------------------------------ */

export async function getAssessmentResult(
  userId: string,
  type: string
): Promise<AssessmentRecord | null> {
  void userId;
  void type;
  // TODO: const { data } = await createClient().from('assessments').select('*').eq('user_id', userId).eq('type', type).order('completed_at', { ascending: false }).limit(1).single();
  return null;
}

export async function saveAssessmentResult(
  result: AssessmentRecord
): Promise<void> {
  void result;
  // TODO: await createClient().from('assessments').insert(result);
}

/* ------------------------------------------------------------------ */
/*  User Profile Queries                                               */
/* ------------------------------------------------------------------ */

export async function getUserProfile(
  userId: string
): Promise<UserProfileRecord | null> {
  void userId;
  // TODO: const { data } = await createClient().from('profiles').select('*').eq('id', userId).single();
  return null;
}

export async function updateUserProfile(
  userId: string,
  data: Partial<UserProfileRecord>
): Promise<void> {
  void userId;
  void data;
  // TODO: await createClient().from('profiles').update(data).eq('id', userId);
}

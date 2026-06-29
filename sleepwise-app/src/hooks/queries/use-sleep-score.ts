import { useQuery } from '@tanstack/react-query';
import { SleepService } from '@/services/sleep-service';
import type { SleepScore } from '@/services/sleep-service';

const sleepService = new SleepService();

/**
 * Fetch the sleep score for a user on a given date.
 */
export function useSleepScore(userId: string, date: string) {
  return useQuery<SleepScore>({
    queryKey: ['sleepScore', userId, date],
    queryFn: () => sleepService.getScore(userId, date),
    enabled: !!userId && !!date,
  });
}

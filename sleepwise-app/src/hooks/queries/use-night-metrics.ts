import { useQuery } from '@tanstack/react-query';
import { SleepService } from '@/services/sleep-service';
import type { MetricSnapshot } from '@/services/sleep-service';

const sleepService = new SleepService();

/**
 * Fetch night metrics for a user on a given date.
 */
export function useNightMetrics(userId: string, date: string) {
  return useQuery<MetricSnapshot>({
    queryKey: ['nightMetrics', userId, date],
    queryFn: () => sleepService.getNightMetrics(userId, date),
    enabled: !!userId && !!date,
  });
}

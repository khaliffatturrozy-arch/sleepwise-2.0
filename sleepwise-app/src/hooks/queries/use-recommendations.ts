import { useQuery } from '@tanstack/react-query';

interface Recommendation {
  id: string;
  type: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

async function fetchRecommendations(
  userId: string,
  date: string
): Promise<Recommendation[]> {
  void userId;
  void date;
  // TODO: implement recommendation engine call
  return [];
}

/**
 * Fetch recommendations for a user on a given date.
 */
export function useRecommendations(userId: string, date: string) {
  return useQuery<Recommendation[]>({
    queryKey: ['recommendations', userId, date],
    queryFn: () => fetchRecommendations(userId, date),
    enabled: !!userId && !!date,
  });
}

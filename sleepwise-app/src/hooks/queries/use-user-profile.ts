import { useQuery } from '@tanstack/react-query';
import { UserService } from '@/services/user-service';
import type { UserProfile } from '@/services/user-service';

const userService = new UserService();

/**
 * Fetch the user profile for a given user ID.
 */
export function useUserProfile(userId: string) {
  return useQuery<UserProfile>({
    queryKey: ['userProfile', userId],
    queryFn: () => userService.getProfile(userId),
    enabled: !!userId,
  });
}

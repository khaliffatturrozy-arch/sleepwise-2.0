import { useMutation, useQueryClient } from '@tanstack/react-query';
import { UserService } from '@/services/user-service';
import type { UserPreferences } from '@/services/user-service';

const userService = new UserService();

/**
 * Update user preferences with optimistic update.
 */
export function useUpdatePreferences(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (updates: Partial<UserPreferences>) =>
      userService.updatePreferences(userId, updates),
    onMutate: async (updates) => {
      await queryClient.cancelQueries({
        queryKey: ['userPreferences', userId],
      });
      const previous = queryClient.getQueryData<UserPreferences>([
        'userPreferences',
        userId,
      ]);
      queryClient.setQueryData<UserPreferences>(
        ['userPreferences', userId],
        (old) => ({ ...(old ?? {} as UserPreferences), ...updates })
      );
      return { previous };
    },
    onError: (_err, _updates, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          ['userPreferences', userId],
          context.previous
        );
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: ['userPreferences', userId],
      });
    },
  });
}

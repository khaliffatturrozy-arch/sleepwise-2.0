import { useMutation, useQueryClient } from '@tanstack/react-query';

interface CheckinData {
  userId: string;
  date: string;
  mood: number;
  energy: number;
  stress: number;
  notes?: string;
}

async function saveCheckin(data: CheckinData): Promise<void> {
  void data;
  // TODO: implement checkin save
}

/**
 * Save a daily check-in with optimistic update.
 */
export function useSaveCheckin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CheckinData) => saveCheckin(data),
    onMutate: async (data) => {
      await queryClient.cancelQueries({
        queryKey: ['checkin', data.userId, data.date],
      });
      const previous = queryClient.getQueryData(['checkin', data.userId, data.date]);
      queryClient.setQueryData(['checkin', data.userId, data.date], data);
      return { previous };
    },
    onError: (_err, data, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          ['checkin', data.userId, data.date],
          context.previous
        );
      }
    },
    onSettled: (_data, _err, vars) => {
      void queryClient.invalidateQueries({
        queryKey: ['checkin', vars.userId, vars.date],
      });
    },
  });
}

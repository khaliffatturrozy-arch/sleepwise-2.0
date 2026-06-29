import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AssessmentService } from '@/services/assessment-service';
import type { AssessmentResult } from '@/services/assessment-service';

const assessmentService = new AssessmentService();

/**
 * Save an assessment result with optimistic update.
 */
export function useSaveAssessment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (result: AssessmentResult) =>
      assessmentService.saveAssessment(result.userId, result),
    onMutate: async (result) => {
      await queryClient.cancelQueries({
        queryKey: ['assessmentHistory', result.userId],
      });
      const previous = queryClient.getQueryData<AssessmentResult[]>([
        'assessmentHistory',
        result.userId,
      ]);
      queryClient.setQueryData<AssessmentResult[]>(
        ['assessmentHistory', result.userId],
        (old) => [...(old ?? []), result]
      );
      return { previous };
    },
    onError: (_err, result, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          ['assessmentHistory', result.userId],
          context.previous
        );
      }
    },
    onSettled: (_data, _err, result) => {
      void queryClient.invalidateQueries({
        queryKey: ['assessmentHistory', result.userId],
      });
    },
  });
}

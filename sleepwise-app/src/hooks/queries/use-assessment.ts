import { useQuery } from '@tanstack/react-query';
import { AssessmentService } from '@/services/assessment-service';
import type { AssessmentType, AssessmentDefinition } from '@/services/assessment-service';

const assessmentService = new AssessmentService();

/**
 * Fetch the definition for a given assessment type.
 */
export function useAssessment(type: AssessmentType) {
  return useQuery<AssessmentDefinition>({
    queryKey: ['assessment', type],
    queryFn: () => assessmentService.getAssessment(type),
    enabled: !!type,
  });
}

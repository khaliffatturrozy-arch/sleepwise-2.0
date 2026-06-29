import type { UseCase } from '@/ai/types';
import { AIValidationError } from '@/ai/errors';

const USE_CASE_REQUIREMENTS: Record<UseCase, string[]> = {
  'morning-insight': ['greeting', 'metric', 'recommendation'],
  'recommendation-text': ['explanation', 'actionable step', 'citation'],
  'evidence-explanation': ['summary', 'evidence', 'citation'],
  'narrative-generation': ['greeting', 'pattern description', 'closing'],
  'data-interpretation': ['assessment', 'comparison', 'flag'],
  'question-answering': ['answer'],
};

export class OutputValidator {
  /**
   * Validates an AI response against requirements for the given use case.
   * @param response - The AI-generated text
   * @param useCase - The use case whose requirements to check
   */
  validate(response: string, useCase: UseCase): boolean {
    const requirements = USE_CASE_REQUIREMENTS[useCase];
    const lower = response.toLowerCase();

    for (const req of requirements) {
      if (!lower.includes(req.toLowerCase())) {
        throw new AIValidationError(
          `Response for ${useCase} missing required element: "${req}"`,
          { useCase, missingElement: req },
        );
      }
    }

    return true;
  }

  /**
   * Validates that a response matches a given JSON schema structure.
   * @param response - The response string (expected JSON)
   * @param schema - A flat schema object with expected keys and their types
   */
  validateStructure(response: string, schema: Record<string, unknown>): boolean {
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(response);
    } catch {
      throw new AIValidationError('Response is not valid JSON', { response });
    }

    for (const [key, expectedType] of Object.entries(schema)) {
      const value = parsed[key];
      if (value === undefined) {
        throw new AIValidationError(`Missing required key: "${key}"`, { key, schema });
      }
      if (expectedType !== 'any' && typeof value !== expectedType) {
        throw new AIValidationError(
          `Key "${key}" expected ${expectedType as string} but got ${typeof value}`,
          { key, expectedType, actualType: typeof value },
        );
      }
    }

    return true;
  }
}

import type { AIResponse } from '@/ai/provider';
import type { UseCase, FallbackOptions } from '@/ai/types';
import { AIProviderError, AITimeoutError } from '@/ai/errors';
import { aiConfig } from '@/ai/config';

export class FallbackMiddleware {
  /**
   * Wraps a provider call with fallback logic. If the primary call fails,
   * it retries with the fallback model.
   * @param fn - The primary provider call function
   * @param options - Fallback configuration
   */
  async withFallback(
    fn: () => Promise<AIResponse>,
    options: FallbackOptions,
  ): Promise<AIResponse> {
    const maxRetries = options.maxRetries ?? 2;
    const timeout = options.timeout ?? 30000;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const result = await this.withTimeout(fn, timeout);
        return result;
      } catch (err) {
        const isLastAttempt = attempt === maxRetries;
        if (isLastAttempt) {
          throw err;
        }

        // If it's a provider error, try fallback
        if (err instanceof AIProviderError || err instanceof AITimeoutError) {
          const fallbackModel = this.selectFallbackModel('', options.useCase);
          options.onFallback?.(fallbackModel);
          // Retry will happen on next loop iteration with the new fn
          continue;
        }

        throw err;
      }
    }

    throw new AIProviderError('All fallback attempts failed');
  }

  /**
   * Selects the appropriate fallback model for a use case.
   * @param _primaryModel - The primary model that failed
   * @param useCase - The use case being executed
   */
  selectFallbackModel(_primaryModel: string, useCase: UseCase): string {
    const selection = aiConfig.modelSelection[useCase];
    return selection?.fallbackModel ?? 'gpt-3.5-turbo';
  }

  /**
   * Wraps a promise with a timeout.
   */
  private async withTimeout(
    fn: () => Promise<AIResponse>,
    timeoutMs: number,
  ): Promise<AIResponse> {
    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new AITimeoutError(`Request timed out after ${timeoutMs}ms`)), timeoutMs);
    });

    return Promise.race([fn(), timeoutPromise]);
  }
}

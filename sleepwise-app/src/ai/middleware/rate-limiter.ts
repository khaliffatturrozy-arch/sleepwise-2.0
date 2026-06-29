import type { UseCase } from '@/ai/types';
import { AITooManyRequestsError } from '@/ai/errors';

interface RateLimitState {
  count: number;
  windowStart: number;
}

export class RateLimiter {
  private state = new Map<string, RateLimitState>();
  private readonly windowMs = 60 * 1000; // 1 minute window
  private readonly maxRequests = 60;

  /**
   * Checks whether the user is allowed to make a request for the given use case.
   * @param userId - The user's unique identifier
   * @param useCase - The AI use case being requested
   */
  async check(userId: string, useCase: UseCase): Promise<boolean> {
    const key = `${userId}:${useCase}`;
    const now = Date.now();
    const entry = this.state.get(key);

    if (!entry || now - entry.windowStart > this.windowMs) {
      return true;
    }

    if (entry.count >= this.maxRequests) {
      throw new AITooManyRequestsError(
        `Rate limit exceeded for ${useCase}. Maximum ${this.maxRequests} requests per minute.`,
        { userId, useCase, limit: this.maxRequests, windowMs: this.windowMs },
      );
    }

    return true;
  }

  /**
   * Increments the request counter for the user and use case.
   * @param userId - The user's unique identifier
   * @param useCase - The AI use case being requested
   */
  async increment(userId: string, useCase: UseCase): Promise<void> {
    const key = `${userId}:${useCase}`;
    const now = Date.now();
    const entry = this.state.get(key);

    if (!entry || now - entry.windowStart > this.windowMs) {
      this.state.set(key, { count: 1, windowStart: now });
    } else {
      entry.count++;
    }
  }
}

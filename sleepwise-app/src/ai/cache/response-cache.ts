import type { AIRequest } from '@/ai/provider';
import type { AIGenerationResult } from '@/ai/types';

interface CacheEntry {
  result: AIGenerationResult;
  createdAt: number;
  expiresAt: number;
}

export class ResponseCache {
  private store = new Map<string, CacheEntry>();

  /**
   * Retrieves a cached response for the given request if a valid entry exists.
   * @param request - The AI request used as the cache key
   */
  async get(request: AIRequest): Promise<AIGenerationResult | null> {
    const key = this.buildKey(request);
    const entry = this.store.get(key);
    if (!entry) return null;

    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }

    return entry.result;
  }

  /**
   * Stores an AI generation result in the cache.
   * @param request - The original AI request
   * @param response - The generation result to cache
   */
  async set(request: AIRequest, response: AIGenerationResult): Promise<void> {
    const key = this.buildKey(request);
    const ttl = 24 * 60 * 60 * 1000; // 24 hours default TTL
    this.store.set(key, {
      result: response,
      createdAt: Date.now(),
      expiresAt: Date.now() + ttl,
    });
  }

  /**
   * Invalidates cache entries whose key contains the given pattern.
   * @param pattern - A string pattern to match against cache keys
   */
  async invalidate(pattern: string): Promise<void> {
    const lower = pattern.toLowerCase();
    for (const key of this.store.keys()) {
      if (key.includes(lower)) {
        this.store.delete(key);
      }
    }
  }

  /**
   * Clears the entire response cache.
   */
  async clear(): Promise<void> {
    this.store.clear();
  }

  /**
   * Builds a deterministic cache key from the AI request.
   */
  private buildKey(request: AIRequest): string {
    const parts = [
      request.model ?? '',
      ...request.messages.map((m) => `${m.role}:${m.content}`),
      String(request.temperature ?? ''),
      String(request.maxTokens ?? ''),
    ];
    return parts.join('||').toLowerCase();
  }
}

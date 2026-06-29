export class ContextCompressor {
  /**
   * Compresses context by removing low-value keys and truncating long strings
   * to fit within a token budget.
   * @param context - The context object to compress
   * @param maxTokens - Maximum allowed tokens (approximate)
   */
  compress(context: Record<string, unknown>, maxTokens: number): Record<string, unknown> {
    const estimateTokens = (val: unknown): number => {
      const str = typeof val === 'string' ? val : JSON.stringify(val);
      return Math.ceil(str.length / 4);
    };

    const currentTokens = estimateTokens(context);
    if (currentTokens <= maxTokens) return context;

    const compressed: Record<string, unknown> = {};
    let usedTokens = 0;

    for (const [key, value] of Object.entries(context)) {
      const tokens = estimateTokens(value);
      if (usedTokens + tokens <= maxTokens) {
        compressed[key] = value;
        usedTokens += tokens;
      } else if (typeof value === 'string') {
        const remaining = maxTokens - usedTokens;
        compressed[key] = value.slice(0, remaining * 4);
        break;
      } else {
        break;
      }
    }

    return compressed;
  }

  /**
   * Prioritizes context fields relevant to the given focus area
   * and discards unrelated fields.
   * @param context - Full context object
   * @param focusArea - The area to focus on (e.g. 'sleep', 'hrv', 'timing')
   */
  prioritizeByRelevance(context: Record<string, unknown>, focusArea: string): Record<string, unknown> {
    const focusKeywords = focusArea.toLowerCase().split(/[\s_-]+/);
    const prioritized: Record<string, unknown> = {};

    // Always include metadata
    if (context.userName) prioritized.userName = context.userName;
    if (context.timestamp) prioritized.timestamp = context.timestamp;

    for (const [key, value] of Object.entries(context)) {
      const keyLower = key.toLowerCase();
      const matches = focusKeywords.some((kw) => keyLower.includes(kw));
      if (matches) {
        prioritized[key] = value;
      }
    }

    return Object.keys(prioritized).length > 1 ? prioritized : context;
  }
}

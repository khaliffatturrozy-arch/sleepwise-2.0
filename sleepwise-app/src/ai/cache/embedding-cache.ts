interface EmbeddingEntry {
  embedding: number[];
  createdAt: number;
}

export class EmbeddingCache {
  private store = new Map<string, EmbeddingEntry>();

  /**
   * Retrieves a cached embedding for the given text if available.
   * @param text - The text whose embedding to look up
   */
  async get(text: string): Promise<number[] | null> {
    const key = this.normalize(text);
    const entry = this.store.get(key);
    if (!entry) return null;
    return entry.embedding;
  }

  /**
   * Stores an embedding vector for the given text.
   * @param text - The source text
   * @param embedding - The embedding vector to cache
   */
  async set(text: string, embedding: number[]): Promise<void> {
    const key = this.normalize(text);
    this.store.set(key, {
      embedding,
      createdAt: Date.now(),
    });
  }

  /**
   * Normalizes text to create a consistent cache key.
   */
  private normalize(text: string): string {
    return text.trim().toLowerCase().replace(/\s+/g, ' ');
  }
}

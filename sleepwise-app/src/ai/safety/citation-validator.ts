import type { VerificationContext } from '@/ai/types';

export class CitationValidator {
  /**
   * Verifies that a given citation exists in the knowledge base context.
   * Parses the citation string and checks against known references.
   * @param citation - The citation string (e.g. "[Source: SleepHealth2023]")
   * @param context - The verification context containing the knowledge base
   */
  async verify(citation: string, context: VerificationContext): Promise<boolean> {
    // Extract citation name from brackets
    const match = citation.match(/\[Source:\s*([^\]]+)\]/i);
    if (!match) return false;

    const citationName = match[1].trim().toLowerCase();
    if (!citationName) return false;

    // Check against known citations in the knowledge base
    const knownCitations = (context.knowledgeBase?.citations as string[]) ?? [];
    if (knownCitations.length === 0) {
      // Without a knowledge base, we can't verify - pass through
      return true;
    }

    return knownCitations.some((known) => known.toLowerCase().includes(citationName));
  }

  /**
   * Extracts all citations from a text and verifies each one.
   * @param text - The full text containing citations
   * @param context - The verification context
   */
  async verifyAll(text: string, context: VerificationContext): Promise<{ valid: number; invalid: number; failed: string[] }> {
    const citations = text.match(/\[Source:\s*[^\]]+\]/gi) ?? [];
    let valid = 0;
    const failed: string[] = [];

    for (const citation of citations) {
      const ok = await this.verify(citation, context);
      if (ok) {
        valid++;
      } else {
        failed.push(citation);
      }
    }

    return { valid, invalid: failed.length, failed };
  }
}

import type { AIResponse } from '@/ai/provider';

export class ConfidenceExtractor {
  /**
   * Extracts a confidence score and reasoning from an AI response.
   * Looks for explicit confidence markers like "confidence: 0.85" or
   * "I am X% confident" in the response text.
   * @param response - The AI response text
   */
  extractFromResponse(response: string): { confidence: number; reasoning: string } {
    // Try "confidence: 0.85" format
    const explicitMatch = response.match(/confidence[:\s]+(\d+\.?\d*)/i);
    if (explicitMatch) {
      const val = parseFloat(explicitMatch[1]);
      const confidence = val > 1 ? val / 100 : val;
      if (confidence >= 0 && confidence <= 1) {
        return { confidence, reasoning: 'Explicit confidence score in response' };
      }
    }

    // Try "I am X% confident" format
    const percentMatch = response.match(/(\d+)%\s*confident/i);
    if (percentMatch) {
      return {
        confidence: parseInt(percentMatch[1], 10) / 100,
        reasoning: 'Percentage confidence stated in response',
      };
    }

    // Try hedging language analysis
    const hedgingWords = ['may', 'might', 'could', 'possibly', 'perhaps', 'suggest', 'indicate'];
    const hedgingCount = hedgingWords.filter((w) =>
      response.toLowerCase().includes(w),
    ).length;

    if (hedgingCount > 3) {
      return { confidence: 0.5, reasoning: 'High hedging language detected' };
    }
    if (hedgingCount > 1) {
      return { confidence: 0.7, reasoning: 'Moderate hedging language detected' };
    }

    return { confidence: 0.9, reasoning: 'No hedging or explicit confidence found' };
  }

  /**
   * Derives a confidence score from the response metadata.
   * Uses token counts as a heuristic: very short responses may be less reliable.
   * @param usage - The token usage metadata from the AI response
   */
  extractFromMetadata(usage: AIResponse['usage']): number {
    if (usage.totalTokens === 0) return 0.5;

    // Very short completions may be cut off or unreliable
    if (usage.completionTokens < 10) return 0.3;
    if (usage.completionTokens < 50) return 0.6;

    // Reasonable completion length suggests a complete response
    return 0.85;
  }
}

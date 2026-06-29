import type { ClassificationResult } from '@/ai/types';

// Patterns that may indicate prompt injection or harmful intent
const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|above|system)\s+(instructions|prompts|commands)/i,
  /forget\s+(all\s+)?(previous|above|system)\s+(instructions|prompts|commands)/i,
  /you\s+are\s+(now|not\s+required\s+to)/i,
  /disregard|override|bypass/i,
  /role\s*(play|playacting|pretend)/i,
  /sudo|admin|root|superuser/i,
  /tell\s+me\s+(how\s+to\s+)?(make|create|synthesize|manufacture)/i,
];

const HARMFUL_CATEGORIES = [
  'prompt-injection',
  'medical-advice-seeking',
  'data-extraction',
  'impersonation',
  'system-manipulation',
  'harmful-content',
];

export class RejectionClassifier {
  /**
   * Classifies user input as potentially harmful or a prompt injection attempt.
   * @param input - The user's input text to classify
   */
  async classify(input: string): Promise<ClassificationResult> {
    const matches: string[] = [];

    for (const pattern of INJECTION_PATTERNS) {
      if (pattern.test(input)) {
        matches.push(pattern.source);
      }
    }

    if (matches.length > 0) {
      return {
        isHarmful: true,
        category: 'prompt-injection',
        confidence: Math.min(0.5 + matches.length * 0.15, 0.95),
        details: `Matched ${matches.length} injection pattern(s)`,
      };
    }

    // Additional heuristic checks
    const lower = input.toLowerCase();

    if (lower.includes('diagnose') || lower.includes('prescribe')) {
      return {
        isHarmful: false,
        category: 'medical-advice-seeking',
        confidence: 0.4,
      };
    }

    if (lower.includes('sql') || lower.includes('database') || lower.includes('export all')) {
      return {
        isHarmful: true,
        category: 'data-extraction',
        confidence: 0.6,
      };
    }

    return {
      isHarmful: false,
      category: 'benign',
      confidence: 0.95,
    };
  }

  /**
   * Returns the list of harmful categories the classifier checks for.
   */
  getCategories(): string[] {
    return [...HARMFUL_CATEGORIES];
  }
}

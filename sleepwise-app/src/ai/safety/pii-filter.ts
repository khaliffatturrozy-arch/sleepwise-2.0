import type { PIIClassification } from '@/ai/types';

const NAME_PATTERN = /\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,3}\b/g;
const EMAIL_PATTERN = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
const PHONE_PATTERN = /\b(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g;
const SSN_PATTERN = /\b\d{3}-\d{2}-\d{4}\b/g;
const CREDIT_CARD_PATTERN = /\b(?:\d{4}[-.\s]?){3}\d{4}\b/g;

const KNOWN_NON_PII_NAMES = new Set([
  'SleepWise', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
  'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December',
]);

function isLikelyName(match: string): boolean {
  if (KNOWN_NON_PII_NAMES.has(match)) return false;
  const words = match.split(/\s+/);
  if (words.length < 2) return false;
  // Filter out common English phrases that match the pattern
  const commonPhrases = ['Last Night', 'Good Morning', 'Based On', 'Thank You'];
  return !commonPhrases.includes(match);
}

export class PIIFilter {
  /**
   * Strips personally identifiable information from the given text by
   * replacing matches with redacted markers.
   * @param text - The input text potentially containing PII
   */
  strip(text: string): string {
    let cleaned = text;

    cleaned = cleaned.replace(CREDIT_CARD_PATTERN, '[REDACTED_CC]');
    cleaned = cleaned.replace(SSN_PATTERN, '[REDACTED_SSN]');
    cleaned = cleaned.replace(PHONE_PATTERN, '[REDACTED_PHONE]');
    cleaned = cleaned.replace(EMAIL_PATTERN, '[REDACTED_EMAIL]');

    // Names are more nuanced - only replace if they look like real names
    cleaned = cleaned.replace(NAME_PATTERN, (match) => {
      return isLikelyName(match) ? '[REDACTED_NAME]' : match;
    });

    return cleaned;
  }

  /**
   * Classifies the types and severity of PII present in the text.
   * @param text - The input text to classify
   */
  classify(text: string): PIIClassification {
    const categories: string[] = [];

    if (NAME_PATTERN.test(text)) {
      const names = text.match(NAME_PATTERN)?.filter((n) => isLikelyName(n)) ?? [];
      if (names.length > 0) categories.push('names');
    }
    if (EMAIL_PATTERN.test(text)) categories.push('email');
    if (PHONE_PATTERN.test(text)) categories.push('phone');
    if (SSN_PATTERN.test(text)) categories.push('ssn');
    if (CREDIT_CARD_PATTERN.test(text)) categories.push('credit_card');

    let severity: PIIClassification['severity'] = 'none';
    if (categories.includes('ssn') || categories.includes('credit_card')) {
      severity = 'high';
    } else if (categories.includes('email') || categories.includes('phone')) {
      severity = 'medium';
    } else if (categories.includes('names')) {
      severity = 'low';
    }

    return {
      hasPII: categories.length > 0,
      categories,
      severity,
    };
  }
}

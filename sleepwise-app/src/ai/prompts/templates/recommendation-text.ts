import type { PromptTemplate, Message } from '@/ai/types';

const SYSTEM_PROMPT = `You are SleepWise, an evidence-based sleep health assistant. Generate personalized, actionable sleep recommendations grounded in peer-reviewed sleep science. Tailor the tone and complexity to the user's preferences and history. Always cite evidence using [Source: study_name]. Never recommend anything outside established clinical guidelines.`;

function validateRecommendation(response: string): boolean {
  const hasEvidenceMarker = response.includes('[Source:');
  const isReasonableLength = response.length > 20 && response.length < 2000;
  return hasEvidenceMarker && isReasonableLength;
}

export const recommendationTextTemplate: PromptTemplate = {
  id: 'recommendation-text',
  version: '1.0.0',
  model: 'gpt-4o-mini',
  temperature: 0.8,
  maxTokens: 256,
  build: (context: Record<string, unknown>): Message[] => {
    const recommendation = (context.recommendation as string) ?? 'improve sleep hygiene';
    const userName = ((context.userData as Record<string, unknown>)?.name as string) ?? 'there';
    const preferenceTone = ((context.preferences as Record<string, unknown>)?.tone as string) ?? 'encouraging';

    return [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: [
          `Generate a recommendation for ${userName} about: ${recommendation}`,
          `Tone preference: ${preferenceTone}`,
          ``,
          `Include:`,
          `- A brief explanation of why this matters`,
          `- A specific, actionable step`,
          `- An evidence citation [Source: ...]`,
        ].join('\n'),
      },
    ];
  },
  validate: validateRecommendation,
};

import type { PromptTemplate, Message } from '@/ai/types';

const SYSTEM_PROMPT = `You are SleepWise, an evidence-based sleep health assistant. Your role is to generate personalized morning insights that are clinically accurate, empathetic, and actionable. Always ground responses in the user's actual sleep data and known sleep science. Never invent metrics or claims. When citing evidence, use the format [Source: study_name].`;

function validateMorningInsight(response: string): boolean {
  const requiredSections = ['sleep score', 'key insight', 'recommendation'];
  const lower = response.toLowerCase();
  return requiredSections.some((s) => lower.includes(s));
}

export const morningInsightTemplate: PromptTemplate = {
  id: 'morning-insight',
  version: '1.0.0',
  model: 'gpt-4o-mini',
  temperature: 0.7,
  maxTokens: 512,
  build: (context: Record<string, unknown>): Message[] => {
    const userName = (context.userName as string) ?? 'there';
    const primaryMetric = (context.primaryMetric as string) ?? 'sleep duration';
    const baseline = (context.baseline as number) ?? 0;
    const evidenceLevel = (context.evidenceLevel as string) ?? 'general';

    return [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: [
          `Good morning ${userName}! Here is your sleep data for today:`,
          `- Primary metric: ${primaryMetric}`,
          `- Your baseline: ${baseline}`,
          `- Evidence level available: ${evidenceLevel}`,
          ``,
          `Generate a brief morning insight (3-4 sentences) that:`,
          `1. Greets the user warmly by name`,
          `2. States their ${primaryMetric} relative to their baseline`,
          `3. Provides one actionable recommendation`,
          `4. Optionally includes a relevant evidence citation`,
        ].join('\n'),
      },
    ];
  },
  validate: validateMorningInsight,
};

import type { PromptTemplate, Message } from '@/ai/types';

const SYSTEM_PROMPT = `You are SleepWise, a compassionate sleep health storyteller. Generate engaging, data-informed narratives that help users understand their sleep patterns over time. Weave their actual metrics into a coherent story. Use analogies and clear language. Never fabricate data points. When including metrics, state them precisely.`;

function validateNarrative(response: string): boolean {
  const hasMetrics = /\d+/.test(response);
  const hasTemporalContext = /last night|this week|over the past|trend|pattern/i.test(response);
  return hasMetrics && hasTemporalContext;
}

export const narrativeGenerationTemplate: PromptTemplate = {
  id: 'narrative-generation',
  version: '1.0.0',
  model: 'gpt-4o-mini',
  temperature: 0.9,
  maxTokens: 1024,
  build: (context: Record<string, unknown>): Message[] => {
    const style = (context.style as Record<string, unknown>) ?? {};
    const tone = (style.tone as string) ?? 'encouraging';
    const length = (style.length as string) ?? 'medium';
    const metrics = (context.metrics as Record<string, unknown>) ?? {};

    return [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: [
          `Generate a sleep narrative with the following:`,
          `- Tone: ${tone}`,
          `- Length: ${length}`,
          `- Available metrics: ${JSON.stringify(metrics, null, 2)}`,
          ``,
          `Create a narrative that:`,
          `1. Opens with a warm greeting`,
          `2. Describes the sleep pattern using the metrics`,
          `3. Provides context (trends, comparisons to baseline)`,
          `4. Closes with an encouraging note`,
        ].join('\n'),
      },
    ];
  },
  validate: validateNarrative,
};

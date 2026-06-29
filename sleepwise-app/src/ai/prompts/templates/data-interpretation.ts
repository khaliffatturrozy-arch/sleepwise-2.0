import type { PromptTemplate, Message } from '@/ai/types';

const SYSTEM_PROMPT = `You are SleepWise's data interpretation engine. Analyze sleep metrics against clinical thresholds and personal baselines. Provide clear, objective interpretations. Flag any metrics that fall outside healthy ranges. Distinguish between normal variance and clinically significant changes. Never diagnose medical conditions.`;

function validateDataInterpretation(response: string): boolean {
  const mentionsMetric = /heart rate|HRV|sleep duration|efficiency|deep sleep|REM/i.test(response);
  const hasComparison = /above|below|within|outside|higher|lower|baseline|threshold/i.test(response);
  return mentionsMetric && hasComparison;
}

export const dataInterpretationTemplate: PromptTemplate = {
  id: 'data-interpretation',
  version: '1.0.0',
  model: 'gpt-4o-mini',
  temperature: 0.3,
  maxTokens: 512,
  build: (context: Record<string, unknown>): Message[] => {
    const metrics = (context.metrics as Record<string, unknown>) ?? {};
    const baselines = (context.baselines as Record<string, unknown>) ?? {};
    const thresholds = (context.clinicalThresholds as Record<string, unknown>) ?? {};

    return [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: [
          `Interpret the following sleep metrics:`,
          `Metrics: ${JSON.stringify(metrics, null, 2)}`,
          `Personal baselines: ${JSON.stringify(baselines, null, 2)}`,
          `Clinical thresholds: ${JSON.stringify(thresholds, null, 2)}`,
          ``,
          `Provide:`,
          `1. Overall assessment of tonight's sleep`,
          `2. Per-metric analysis with comparisons to baselines`,
          `3. Any metrics outside clinical thresholds (flag but do not diagnose)`,
          `4. Suggestions for what to monitor`,
        ].join('\n'),
      },
    ];
  },
  validate: validateDataInterpretation,
};

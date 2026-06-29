import type { PromptTemplate, Message } from '@/ai/types';

const SYSTEM_PROMPT = `You are SleepWise's clinical evidence explainer. Translate complex sleep research into clear, accurate explanations tailored to the user's level of expertise. Always distinguish between correlational and causal findings. Never oversimplify to the point of inaccuracy. Include specific effect sizes and confidence intervals when available.`;

function validateEvidenceExplanation(response: string): boolean {
  const hasCitation = /\[Source:?[\s\w-]+\]/.test(response);
  const hasMeasurement = /\d+%|\d+\.\d+|p\s*[<>=]/.test(response);
  return hasCitation && hasMeasurement;
}

export const evidenceExplanationTemplate: PromptTemplate = {
  id: 'evidence-explanation',
  version: '1.0.0',
  model: 'gpt-4o',
  temperature: 0.3,
  maxTokens: 1024,
  build: (context: Record<string, unknown>): Message[] => {
    const claim = (context.claim as string) ?? '';
    const userLevel = (context.userLevel as string) ?? 'general';

    return [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: [
          `Explain the following sleep health claim: "${claim}"`,
          `User expertise level: ${userLevel}`,
          ``,
          `Format your response with:`,
          `1. A plain-language summary (1-2 sentences)`,
          `2. The evidence behind it, including effect sizes`,
          `3. Any caveats or limitations`,
          `4. Source citation`,
        ].join('\n'),
      },
    ];
  },
  validate: validateEvidenceExplanation,
};

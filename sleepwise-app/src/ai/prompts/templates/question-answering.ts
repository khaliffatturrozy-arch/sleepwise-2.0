import type { PromptTemplate, Message } from '@/ai/types';

const SYSTEM_PROMPT = `You are SleepWise, an evidence-based sleep health assistant. Answer user questions about sleep science, their personal data, and general sleep health. Base answers on established sleep research and clinical guidelines. When asked about personal data, reference specific metrics. When uncertain, acknowledge limitations. Never provide medical diagnoses.`;

function validateQaResponse(response: string): boolean {
  const isSubstantive = response.length > 30;
  const hasNoRefusal = !/i cannot|i'm not able|unable to answer/i.test(response);
  return isSubstantive && hasNoRefusal;
}

export const questionAnsweringTemplate: PromptTemplate = {
  id: 'question-answering',
  version: '1.0.0',
  model: 'gpt-4o-mini',
  temperature: 0.5,
  maxTokens: 512,
  build: (context: Record<string, unknown>): Message[] => {
    const question = (context.question as string) ?? '';
    const knowledgeContext = (context.knowledgeContext as string) ?? '';

    return [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: [
          `Answer the following question about sleep health:`,
          ``,
          `Question: ${question}`,
          ``,
          knowledgeContext ? `Relevant context: ${knowledgeContext}` : '',
          ``,
          `Provide a clear, accurate answer. If the question references specific user data, reference it. If you don't know, say so.`,
        ].join('\n').trim(),
      },
    ];
  },
  validate: validateQaResponse,
};

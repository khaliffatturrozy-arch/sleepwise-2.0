import type { AIConfig } from '@/ai/types';

const defaultConfig: AIConfig = {
  defaultProvider: 'openai',
  providers: {
    openai: {
      baseUrl: 'https://api.openai.com/v1',
      timeoutMs: 30000,
      maxRetries: 3,
    },
    anthropic: {
      baseUrl: 'https://api.anthropic.com/v1',
      timeoutMs: 30000,
      maxRetries: 3,
    },
    gemini: {
      baseUrl: 'https://generativelanguage.googleapis.com/v1',
      timeoutMs: 30000,
      maxRetries: 3,
    },
    local: {
      baseUrl: 'http://localhost:11434',
      timeoutMs: 60000,
      maxRetries: 1,
    },
  },
  modelSelection: {
    'morning-insight': {
      defaultModel: 'gpt-4o-mini',
      fallbackModel: 'gpt-3.5-turbo',
      onDeviceAlternative: 'llama3.2:1b',
      temperature: 0.7,
      maxTokens: 512,
    },
    'recommendation-text': {
      defaultModel: 'gpt-4o-mini',
      fallbackModel: 'gpt-3.5-turbo',
      onDeviceAlternative: 'llama3.2:1b',
      temperature: 0.8,
      maxTokens: 256,
    },
    'evidence-explanation': {
      defaultModel: 'gpt-4o',
      fallbackModel: 'gpt-4o-mini',
      onDeviceAlternative: 'llama3.2:3b',
      temperature: 0.3,
      maxTokens: 1024,
    },
    'narrative-generation': {
      defaultModel: 'gpt-4o-mini',
      fallbackModel: 'gpt-3.5-turbo',
      onDeviceAlternative: 'llama3.2:1b',
      temperature: 0.9,
      maxTokens: 1024,
    },
    'data-interpretation': {
      defaultModel: 'gpt-4o-mini',
      fallbackModel: 'gpt-3.5-turbo',
      onDeviceAlternative: 'llama3.2:1b',
      temperature: 0.3,
      maxTokens: 512,
    },
    'question-answering': {
      defaultModel: 'gpt-4o-mini',
      fallbackModel: 'gpt-3.5-turbo',
      onDeviceAlternative: 'llama3.2:1b',
      temperature: 0.5,
      maxTokens: 512,
    },
  },
  safety: {
    hallucinationGuard: true,
    piiFilter: true,
    outputValidation: true,
    citationValidation: true,
    rejectionClassification: true,
  },
  cache: {
    enabled: true,
    ttlHours: 24,
    maxEntries: 1000,
  },
  rateLimits: {
    requestsPerMinute: 60,
    maxConcurrent: 10,
  },
};

export const aiConfig: AIConfig = defaultConfig;

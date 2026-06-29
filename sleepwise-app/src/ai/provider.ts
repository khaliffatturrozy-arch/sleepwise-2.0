import type { Message } from '@/ai/types';

export type ModelCapabilityId = 'text-generation' | 'streaming' | 'embeddings' | 'function-calling' | 'vision';

export interface ModelCapability {
  id: ModelCapabilityId;
  description: string;
}

export interface AIRequest {
  messages: Message[];
  temperature?: number;
  maxTokens?: number;
  model?: string;
  stream?: boolean;
}

export interface AIResponse {
  content: string;
  model: string;
  usage: { promptTokens: number; completionTokens: number; totalTokens: number };
  latency: number;
  finishReason: 'stop' | 'length' | 'content_filter' | 'error';
}

export interface AIModelProvider {
  name: string;
  capabilities: ModelCapability[];
  complete(request: AIRequest): Promise<AIResponse>;
  stream?(request: AIRequest): AsyncIterable<AIResponse>;
  embed?(text: string): Promise<number[]>;
}

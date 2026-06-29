import type { AIModelProvider, AIRequest, AIResponse, ModelCapability } from '@/ai/provider';
import { AIProviderError, AITimeoutError } from '@/ai/errors';

const CAPABILITIES: ModelCapability[] = [
  { id: 'text-generation', description: 'Generates natural language text responses' },
  { id: 'streaming', description: 'Supports streaming token-by-token responses' },
];

export class AnthropicProvider implements AIModelProvider {
  readonly name = 'anthropic';
  readonly capabilities = CAPABILITIES;

  /** @inheritdoc */
  async complete(request: AIRequest): Promise<AIResponse> {
    // TODO: Implement actual Anthropic API call using Messages API
    const start = Date.now();
    try {
      await new Promise((resolve) => setTimeout(resolve, 100));
      return {
        content: `[Anthropic response for: ${request.messages[request.messages.length - 1]?.content?.slice(0, 50)}...]`,
        model: request.model ?? 'claude-3-haiku-20240307',
        usage: {
          promptTokens: 0,
          completionTokens: 0,
          totalTokens: 0,
        },
        latency: Date.now() - start,
        finishReason: 'stop',
      };
    } catch (err) {
      if (err instanceof AIProviderError || err instanceof AITimeoutError) throw err;
      throw new AIProviderError('Anthropic completion failed', { originalError: err });
    }
  }

  /** @inheritdoc */
  async *stream(request: AIRequest): AsyncIterable<AIResponse> {
    // TODO: Implement actual streaming via Anthropic SSE
    yield {
      content: '[streaming placeholder]',
      model: request.model ?? 'claude-3-haiku-20240307',
      usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
      latency: 0,
      finishReason: 'stop',
    };
  }
}

import type { AIModelProvider, AIRequest, AIResponse, ModelCapability } from '@/ai/provider';
import { AIProviderError } from '@/ai/errors';

const CAPABILITIES: ModelCapability[] = [
  { id: 'text-generation', description: 'Generates natural language text responses' },
];

export class LocalProvider implements AIModelProvider {
  readonly name = 'local';
  readonly capabilities = CAPABILITIES;

  /** @inheritdoc */
  async complete(request: AIRequest): Promise<AIResponse> {
    // TODO: Implement actual local model call (Ollama, llama.cpp, etc.)
    const start = Date.now();
    try {
      await new Promise((resolve) => setTimeout(resolve, 200));
      return {
        content: `[Local model response for: ${request.messages[request.messages.length - 1]?.content?.slice(0, 50)}...]`,
        model: request.model ?? 'llama3.2:1b',
        usage: {
          promptTokens: 0,
          completionTokens: 0,
          totalTokens: 0,
        },
        latency: Date.now() - start,
        finishReason: 'stop',
      };
    } catch (err) {
      throw new AIProviderError('Local model completion failed', { originalError: err });
    }
  }
}

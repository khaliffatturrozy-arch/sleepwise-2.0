import type { AIRequest, AIResponse } from '@/ai/provider';

// TODO: Replace with actual logging service
// import { logger } from '@/lib/logger';

export class LoggingMiddleware {
  /**
   * Logs a successful AI request and response pair.
   * @param request - The outgoing AI request
   * @param response - The received AI response
   */
  async log(request: AIRequest, response: AIResponse): Promise<void> {
    const entry = {
      type: 'ai_request',
      model: response.model,
      promptTokens: response.usage.promptTokens,
      completionTokens: response.usage.completionTokens,
      totalTokens: response.usage.totalTokens,
      latency: response.latency,
      finishReason: response.finishReason,
      timestamp: new Date().toISOString(),
      // Log message count and roles without storing full content for privacy
      messages: request.messages.map((m) => ({ role: m.role, length: m.content.length })),
    };

    // eslint-disable-next-line no-console
    console.log('[AI Log]', JSON.stringify(entry));
  }

  /**
   * Logs an error that occurred during an AI request.
   * @param request - The request that caused the error
   * @param error - The error that occurred
   */
  async logError(request: AIRequest, error: Error): Promise<void> {
    const entry = {
      type: 'ai_error',
      error: {
        name: error.name,
        message: error.message,
        stack: error.stack,
      },
      timestamp: new Date().toISOString(),
      messages: request.messages.map((m) => ({ role: m.role, length: m.content.length })),
    };

    // eslint-disable-next-line no-console
    console.error('[AI Error]', JSON.stringify(entry));
  }
}

import type { PromptTemplate, Message } from '@/ai/types';

export class PromptBuilder {
  /**
   * Builds a complete message array from a template and context variables.
   * @param template - The prompt template to use
   * @param context - Variables to inject into the template
   */
  build(template: PromptTemplate, context: Record<string, unknown>): Message[] {
    const messages = template.build(context);
    return this.injectContext(messages, context);
  }

  /**
   * Injects context variables into message content using {{variable}} placeholders.
   * @param messages - The message array to process
   * @param context - Variables to substitute
   */
  injectContext(messages: Message[], context: Record<string, unknown>): Message[] {
    return messages.map((msg) => ({
      ...msg,
      content: msg.content.replace(/\{\{(\w+)\}\}/g, (_match, key) => {
        const val = context[key];
        return val !== undefined ? String(val) : `{{${key}}}`;
      }),
    }));
  }

  /**
   * Validates the AI response against the template's validation rules.
   * @param template - The template that generated the prompt
   * @param response - The AI response to validate
   */
  validateOutput(template: PromptTemplate, response: string): boolean {
    return template.validate(response);
  }
}

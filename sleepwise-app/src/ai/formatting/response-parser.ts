export class ResponseParser {
  /**
   * Parses a structured AI response into a key-value object.
   * Supports JSON, markdown frontmatter, and plain text formats.
   * @param response - The raw AI response string
   * @param format - Expected format of the response
   */
  parseStructured(response: string, format: 'json' | 'markdown' | 'text'): Record<string, unknown> {
    switch (format) {
      case 'json':
        return this.extractJson(response) ?? { raw: response };
      case 'markdown':
        return this.parseMarkdown(response);
      case 'text':
      default:
        return { content: response };
    }
  }

  /**
   * Extracts the first JSON object from a text string.
   * Handles JSON wrapped in markdown code blocks or inline.
   * @param text - The text potentially containing JSON
   */
  extractJson(text: string): Record<string, unknown> | null {
    // Try to find JSON in code blocks
    const codeBlockMatch = text.match(/```(?:json)?\s*\n?([\s\S]*?)```/);
    const jsonStr = codeBlockMatch?.[1] ?? text;

    // Find the first { ... } or [ ... ] construct
    const objectMatch = jsonStr.match(/\{[\s\S]*\}/);
    const arrayMatch = jsonStr.match(/\[[\s\S]*\]/);
    const candidate = objectMatch?.[0] ?? arrayMatch?.[0];

    if (!candidate) return null;

    try {
      const parsed = JSON.parse(candidate);
      if (typeof parsed === 'object' && parsed !== null) {
        return parsed as Record<string, unknown>;
      }
      return { value: parsed };
    } catch {
      return null;
    }
  }

  /**
   * Parses simple markdown into a structured object by sections.
   */
  private parseMarkdown(markdown: string): Record<string, unknown> {
    const sections: Record<string, unknown> = {};
    const headingRegex = /^#{1,3}\s+(.+)$/gm;
    let lastHeading = 'content';
    const lines = markdown.split('\n');

    for (const line of lines) {
      const headingMatch = headingRegex.exec(line);
      if (headingMatch) {
        lastHeading = headingMatch[1].toLowerCase().replace(/\s+/g, '_');
        sections[lastHeading] = '';
      } else if (lastHeading) {
        const existing = sections[lastHeading] as string ?? '';
        sections[lastHeading] = existing + (existing ? '\n' : '') + line;
      }
    }

    return sections;
  }
}

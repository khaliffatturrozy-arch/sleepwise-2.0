import type { ComponentNode } from '@/ai/types';

export class MarkdownRenderer {
  /**
   * Renders a markdown string into an array of component nodes,
   * each representing a UI component structure with props.
   * @param markdown - The markdown string to parse
   */
  renderToComponents(markdown: string): ComponentNode[] {
    const nodes: ComponentNode[] = [];
    const lines = markdown.split('\n');
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Headings
      const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
      if (headingMatch) {
        nodes.push({
          type: 'heading',
          props: { level: headingMatch[1].length, text: headingMatch[2] },
        });
        i++;
        continue;
      }

      // Divider
      if (/^---+\s*$/.test(line)) {
        nodes.push({ type: 'divider', props: {} });
        i++;
        continue;
      }

      // Unordered list
      if (/^[-*+]\s/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^[-*+]\s/.test(lines[i])) {
          items.push(lines[i].replace(/^[-*+]\s/, ''));
          i++;
        }
        nodes.push({ type: 'list', props: { ordered: false, items } });
        continue;
      }

      // Ordered list
      if (/^\d+\.\s/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
          items.push(lines[i].replace(/^\d+\.\s/, ''));
          i++;
        }
        nodes.push({ type: 'list', props: { ordered: true, items } });
        continue;
      }

      // Citations
      const citationMatch = line.match(/\[Source:\s*([^\]]+)\]/);
      if (citationMatch) {
        nodes.push({ type: 'citation', props: { source: citationMatch[1], text: line } });
        i++;
        continue;
      }

      // Emphasis (bold/italic)
      if (/\*\*.*\*\*|\*.*\*/.test(line) && line.trim()) {
        nodes.push({ type: 'emphasis', props: { text: line } });
        i++;
        continue;
      }

      // Paragraph (non-empty lines)
      if (line.trim()) {
        const paragraphLines: string[] = [line];
        i++;
        while (i < lines.length && lines[i].trim() && !/^#/.test(lines[i]) && !/^---/.test(lines[i])) {
          paragraphLines.push(lines[i]);
          i++;
        }
        nodes.push({ type: 'paragraph', props: { text: paragraphLines.join(' ') } });
        continue;
      }

      i++;
    }

    return nodes;
  }
}

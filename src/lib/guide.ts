// Reads a guide's text file. The Swedish and English files have the same pages
// in the same order, so a page number means the same thing in both.
//
//   @@ 05 | RUNNING HEAD      starts a page
//   A LINE IN CAPITALS        first line of a page: the label above the title
//   ## Title | second line    the page title
//   *text*                    set in italics
//   ### Heading
//   > text                    set off with a rule
//   ==text==                  highlighted
//   **text**                  bold
//   :: name                   cards, steps, table, toc, tree, image, idea,
//                             callout or refs; one "left | right" per line
export type Block =
  | { type: 'h' | 'p' | 'i' | 'quote'; html: string }
  | { type: 'cards' | 'steps' | 'table' | 'toc' | 'tree' | 'image' | 'idea' | 'callout' | 'refs'; boxed: boolean; rows: string[][] };
export interface Page { n: string; head: string; label?: string; title: string[]; blocks: Block[] }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const inline = (s: string) => esc(s).replace(/==(.+?)==/g, '<mark>$1</mark>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

export function parseGuide(raw: string): Page[] {
  return raw.split(/^@@ /m).slice(1).map((chunk) => {
    const [first, ...parts] = chunk.trim().split(/\n\s*\n/);
    const [n, head = ''] = first.split('|').map((s) => s.trim());
    const page: Page = { n, head, title: [], blocks: [] };
    for (const part of parts.map((s) => s.trim())) {
      if (part.startsWith('## ')) page.title = part.slice(3).split('|').map((s) => s.trim());
      else if (!page.title.length) page.label = part;
      else if (part.startsWith('### ')) page.blocks.push({ type: 'h', html: inline(part.slice(4)) });
      else if (part.startsWith('> ')) page.blocks.push({ type: 'quote', html: inline(part.slice(2)) });
      else if (part.startsWith(':: ')) {
        const [name, ...rows] = part.slice(3).split('\n');
        const [type, opt] = name.split(' ');
        page.blocks.push({ type: type as 'cards', boxed: opt === 'boxed', rows: rows.map((r) => r.split(' | ').map((s) => s.trim())) });
      } else if (/^\*(?!\*)/.test(part)) page.blocks.push({ type: 'i', html: inline(part.slice(1, -1)) });
      else page.blocks.push({ type: 'p', html: inline(part) });
    }
    return page;
  });
}

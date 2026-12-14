// Reads a guide's text file. The Swedish and English files have the same pages
// in the same order, so a page number means the same thing in both.
//
//   @@ 05 | RUNNING HEAD | 07 starts a page; the last part names its picture (- for none), if it is not 05
//   A LINE IN CAPITALS        first line of a page: the label above the title
//   ## Title | second line    the page title
//   *text*                    set in italics
//   ### Heading
//   > text                    set off with a rule
//   **text**                  bold
//   [text](/address/)         link, in running text
//   :: name                   cards, steps, table, toc, tree, image, idea,
//                             callout or refs; one "left | right" per line
//   :: try risk               an exercise: risk, record or test
export type Block =
  | { type: 'h' | 'p' | 'i' | 'quote'; html: string }
  | { type: 'cards' | 'steps' | 'table' | 'toc' | 'tree' | 'image' | 'idea' | 'callout' | 'refs'; boxed: boolean; rows: string[][] }
  | { type: 'try'; kind: 'risk' | 'record' | 'test' };
export interface Page { n: string; head: string; picture: string; label?: string; title: string[]; blocks: Block[] }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const inline = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s"]*)\)/g, '<a href="$2">$1</a>');

export function parseGuide(raw: string): Page[] {
  return raw.split(/^@@ /m).slice(1).map((chunk) => {
    const [first, ...parts] = chunk.trim().split(/\n\s*\n/);
    const [n, head = '', picture = n] = first.split('|').map((s) => s.trim());
    const page: Page = { n, head, picture, title: [], blocks: [] };
    for (const part of parts.map((s) => s.trim())) {
      if (part.startsWith('## ')) page.title = part.slice(3).split('|').map((s) => s.trim());
      else if (!page.title.length) page.label = part;
      else if (part.startsWith('### ')) page.blocks.push({ type: 'h', html: inline(part.slice(4)) });
      else if (part.startsWith('> ')) page.blocks.push({ type: 'quote', html: inline(part.slice(2)) });
      else if (part.startsWith(':: ')) {
        const [name, ...rows] = part.slice(3).split('\n');
        const [type, opt] = name.split(' ');
        if (type === 'try') { page.blocks.push({ type: 'try', kind: opt as 'risk' }); continue; }
        page.blocks.push({ type: type as 'cards', boxed: opt === 'boxed', rows: rows.map((r) => r.split(' | ').map((s) => s.trim())) });
      } else if (/^\*(?!\*)/.test(part)) page.blocks.push({ type: 'i', html: inline(part.slice(1, -1)) });
      else page.blocks.push({ type: 'p', html: inline(part) });
    }
    return page;
  });
}

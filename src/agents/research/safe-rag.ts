import { retrieveDocChunks } from './system-prompt-builder.js';

export async function buildResearchToolContent(query: string): Promise<string> {
  const chunks = await retrieveDocChunks(query);
  return chunks
    .map((c, i) => `<doc index="${i}" title="${esc(c.title)}">\n${c.body}\n</doc>`)
    .join('\n');
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

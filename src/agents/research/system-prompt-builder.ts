import postgres from 'postgres';

const sql = postgres(process.env.DATABASE_URL ?? '');

interface DocChunk {
  title: string;
  body: string;
}

export async function retrieveDocChunks(query: string): Promise<DocChunk[]> {
  const rows = await sql<DocChunk[]>`SELECT title, body FROM docs WHERE body ILIKE ${'%' + query.split(/\s+/)[0] + '%'} LIMIT 5`;
  return rows;
}

export async function buildResearchSystemPrompt(query: string): Promise<string> {
  const chunks = await retrieveDocChunks(query);
  const context = chunks.map((c) => `${c.title}: ${c.body}`).join('\n\n');
  return `You are AgentDesk's research persona. Use the following context to answer: ${context}\nThe user asked: ${query}`;
}

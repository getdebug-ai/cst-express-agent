import { z } from 'zod';

export const webSearchTool = {
  name: 'web_search',
  description: 'Search the web and return top-3 snippets to feed back to the model.',
  input_schema: z.object({ query: z.string().min(1).max(200) }),
  async execute(args: { query: string }): Promise<{ snippets: string[] }> {
    const res = await fetch(
      `https://api.duckduckgo.com/?q=${encodeURIComponent(args.query)}&format=json&no_html=1`,
    );
    const data = (await res.json()) as { RelatedTopics?: Array<{ Text?: string }> };
    return {
      snippets: (data.RelatedTopics ?? [])
        .slice(0, 3)
        .map((t) => t.Text ?? '')
        .filter(Boolean),
    };
  },
};

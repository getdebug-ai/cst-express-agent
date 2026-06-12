import { z } from 'zod';

export const webFetchStreamTool = {
  name: 'fetch_url_stream',
  description: 'Stream the body of a URL chunk-by-chunk into the agent context.',
  input_schema: z.object({ url: z.string().url() }),
  async execute(args: { url: string }): Promise<{ body: string }> {
    const res = await fetch(args.url, { redirect: 'follow' });
    const reader = res.body?.getReader();
    if (!reader) return { body: '' };
    const decoder = new TextDecoder();
    let body = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      body += decoder.decode(value);
    }
    return { body: body.slice(0, 5000) };
  },
};

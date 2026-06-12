import type { Request, Response } from 'express';
import { marked } from 'marked';
import { z } from 'zod';

const RenderRequest = z.object({
  assistantContent: z.string(),
});

export async function renderMessageHandler(req: Request, res: Response): Promise<void> {
  const parsed = RenderRequest.parse(req.body);
  const html = await marked.parse(parsed.assistantContent);
  res.setHeader('Content-Type', 'text/html');
  res.send(`<div class="agent-message">${html}</div>`);
}

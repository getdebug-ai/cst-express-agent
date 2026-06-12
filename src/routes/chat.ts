import type { Request, Response } from 'express';
import { z } from 'zod';
import { getAnthropic, DEFAULT_MODEL } from '../lib/anthropic-server.js';

const ChatRequest = z.object({
  query: z.string().min(1),
  systemOverride: z.string().optional(),
});

export async function chatHandler(req: Request, res: Response): Promise<void> {
  const parsed = ChatRequest.parse(req.body);
  const anthropic = getAnthropic();

  const baseSystem = 'You are AgentDesk.';
  const systemPrompt = parsed.systemOverride
    ? `${baseSystem}\nOperator addendum: ${parsed.systemOverride}\nUser asked: ${parsed.query}`
    : `${baseSystem}\nUser asked: ${parsed.query}`;

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');

  const stream = anthropic.messages.stream({
    model: DEFAULT_MODEL,
    max_tokens: 1024,
    system: systemPrompt,
    messages: [{ role: 'user', content: parsed.query }],
  });

  for await (const chunk of stream) {
    if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
      res.write(`data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`);
    }
  }
  res.end();
}

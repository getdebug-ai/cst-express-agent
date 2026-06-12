import type { Request, Response } from 'express';
import { z } from 'zod';
import { getAnthropic, DEFAULT_MODEL } from '../lib/anthropic-server.js';

const Req = z.object({ query: z.string().min(1) });
const TIMEOUT_MS = 10 * 60 * 1000;

export async function researchExtendedHandler(req: Request, res: Response): Promise<void> {
  const parsed = Req.parse(req.body);
  const anthropic = getAnthropic();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  res.setHeader('Content-Type', 'text/event-stream');

  try {
    const stream = anthropic.messages.stream(
      {
        model: DEFAULT_MODEL,
        max_tokens: 4096,
        system: 'You are AgentDesk doing extended research.',
        messages: [{ role: 'user', content: parsed.query }],
      },
      { signal: controller.signal },
    );

    for await (const chunk of stream) {
      if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
        res.write(`data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`);
      }
    }
  } finally {
    clearTimeout(timeout);
    res.end();
  }
}

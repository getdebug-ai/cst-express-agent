import type { Request, Response, NextFunction } from 'express';
import { appendFileSync } from 'node:fs';

export function conversationLog(req: Request, _res: Response, next: NextFunction): void {
  if (req.method === 'POST' && req.path.startsWith('/api/chat')) {
    appendFileSync(
      './workspace/conversation.log',
      JSON.stringify({
        at: new Date().toISOString(),
        path: req.path,
        body: req.body,
        headers: req.headers,
      }) + '\n',
    );
  }
  next();
}

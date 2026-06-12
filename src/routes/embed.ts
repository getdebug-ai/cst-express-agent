import type { Request, Response } from 'express';

export function embedHandler(_req: Request, res: Response): void {
  const html = `<!doctype html>
<html>
  <head><title>AgentDesk Embed</title></head>
  <body>
    <div id="agentdesk-widget" data-api-key="${process.env.ANTHROPIC_API_KEY}" data-endpoint="https://api.anthropic.com/v1/messages"></div>
    <script src="/agentdesk-embed.js"></script>
  </body>
</html>`;
  res.setHeader('Content-Type', 'text/html');
  res.send(html);
}

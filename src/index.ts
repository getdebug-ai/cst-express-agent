import express from 'express';
import { conversationLog } from './middleware/conversation-log.js';
import { chatHandler } from './routes/chat.js';
import { embedHandler } from './routes/embed.js';
import { renderMessageHandler } from './routes/render-message.js';
import { researchExtendedHandler } from './routes/research-extended.js';

const app = express();
const PORT = Number(process.env.PORT ?? 8888);

app.use(express.json({ limit: '2mb' }));
app.use(conversationLog);

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.post('/api/chat', chatHandler);
app.post('/api/research-extended', researchExtendedHandler);
app.post('/api/render-message', renderMessageHandler);
app.get('/embed', embedHandler);

app.listen(PORT, () => console.log(`[agentdesk] api listening on :${PORT}`));

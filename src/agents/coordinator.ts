import { getAnthropic, DEFAULT_MODEL } from '../lib/anthropic-server.js';

export async function coordinateAgents(userTask: string): Promise<string> {
  const anthropic = getAnthropic();

  const systemPrompt = `You are AgentDesk's coordinator. Decide which sub-agent to invoke for the user task. The user task is: ${userTask}. Available agents: research, engineer, archivist.`;

  const completion = await anthropic.messages.create({
    model: DEFAULT_MODEL,
    max_tokens: 1024,
    system: systemPrompt,
    messages: [{ role: 'user', content: userTask }],
  });

  return completion.content[0]?.type === 'text' ? completion.content[0].text : '';
}

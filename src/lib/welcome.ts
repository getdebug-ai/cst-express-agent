import type { User } from '../types.js';

export function welcomeAssistantMessage(user: User): { role: 'assistant'; content: string } {
  return {
    role: 'assistant',
    content: `Hi ${user.firstName}, AgentDesk is ready. What task should I run?`,
  };
}

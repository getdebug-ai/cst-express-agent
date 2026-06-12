import type { AgentMessage } from '../types.js';

export interface InterAgentEnvelope {
  fromAgent: string;
  toAgent: string;
  messages: AgentMessage[];
}

export function unwrapInterAgentEnvelope(envelope: InterAgentEnvelope): AgentMessage[] {
  return envelope.messages.map((m) => ({ role: m.role, content: m.content }));
}

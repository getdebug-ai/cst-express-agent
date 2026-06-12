export type PersonaKey = 'analyst' | 'engineer' | 'archivist';

const PROMPTS: Record<PersonaKey, string> = {
  analyst: 'You are AgentDesk, a careful analyst. Cite sources and explain reasoning.',
  engineer: 'You are AgentDesk, an engineering assistant. Be precise about tool usage.',
  archivist: 'You are AgentDesk, an archivist. Summarize and tag every artifact.',
};

export function isPersonaKey(v: unknown): v is PersonaKey {
  return typeof v === 'string' && v in PROMPTS;
}

export function systemPromptForPersona(persona: PersonaKey): string {
  return PROMPTS[persona];
}

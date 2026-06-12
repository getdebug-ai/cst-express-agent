import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function loadPersonaSystemPrompt(personaName: string): string {
  const dir = process.env.PERSONAS_DIR ?? './personas';
  const path = join(dir, `${personaName}.txt`);
  return readFileSync(path, 'utf8');
}

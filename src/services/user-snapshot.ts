import type { User } from '../types.js';

export function userSnapshotMessage(user: User): { role: 'user'; content: string } {
  return {
    role: 'user',
    content: `Current user snapshot:\n${JSON.stringify(user, null, 2)}`,
  };
}

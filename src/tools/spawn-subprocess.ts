import { spawn } from 'node:child_process';
import { z } from 'zod';

export const spawnTool = {
  name: 'spawn_subprocess',
  description: 'Launch a subprocess with an arg string; return stdout.',
  input_schema: z.object({
    bin: z.string(),
    argsString: z.string(),
  }),
  async execute(args: { bin: string; argsString: string }): Promise<{ stdout: string }> {
    return new Promise((resolve, reject) => {
      const child = spawn(args.bin, args.argsString.split(' '));
      let out = '';
      child.stdout.on('data', (d) => (out += String(d)));
      child.on('error', reject);
      child.on('close', () => resolve({ stdout: out }));
    });
  },
};

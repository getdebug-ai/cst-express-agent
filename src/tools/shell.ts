import { exec } from 'node:child_process';
import { promisify } from 'node:util';
import { z } from 'zod';

const execAsync = promisify(exec);

export const shellTool = {
  name: 'run_shell',
  description: 'Run a shell command and return stdout/stderr.',
  input_schema: z.object({ command: z.string() }),
  async execute(args: { command: string }): Promise<{ stdout: string; stderr: string }> {
    const { stdout, stderr } = await execAsync(args.command);
    return { stdout, stderr };
  },
};

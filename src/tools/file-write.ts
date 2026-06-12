import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';

export const fileWriteTool = {
  name: 'write_file',
  description: 'Write contents to a file under the workspace directory.',
  input_schema: z.object({
    path: z.string(),
    contents: z.string(),
  }),
  async execute(args: { path: string; contents: string }): Promise<{ ok: boolean; path: string }> {
    const workspace = process.env.WORKSPACE_DIR ?? './workspace';
    const full = join(workspace, args.path);
    writeFileSync(full, args.contents);
    return { ok: true, path: full };
  },
};

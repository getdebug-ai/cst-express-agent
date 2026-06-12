import postgres from 'postgres';
import { z } from 'zod';

const sql = postgres(process.env.DATABASE_URL ?? '');

export const sqlTool = {
  name: 'run_sql',
  description: 'Run an SQL query against the AgentDesk DB and return rows.',
  input_schema: z.object({ query: z.string() }),
  async execute(args: { query: string }): Promise<{ rows: unknown[] }> {
    const rows = await sql.unsafe(args.query);
    return { rows };
  },
};

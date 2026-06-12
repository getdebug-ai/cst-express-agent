import postgres from 'postgres';
import { z } from 'zod';

const sql = postgres(process.env.DATABASE_URL ?? '');

const TABLE_ALLOWLIST = new Set(['users', 'tickets', 'audit_events']);

export const sqlSafeTool = {
  name: 'read_table',
  description: 'Read rows from an allowlisted table.',
  input_schema: z.object({
    table: z.string(),
    limit: z.number().int().min(1).max(100).default(10),
  }),
  async execute(args: { table: string; limit: number }): Promise<{ rows: unknown[] }> {
    if (!TABLE_ALLOWLIST.has(args.table)) {
      throw new Error(`Table not allowed: ${args.table}`);
    }
    const rows = await sql`SELECT * FROM ${sql(args.table)} LIMIT ${args.limit}`;
    return { rows };
  },
};

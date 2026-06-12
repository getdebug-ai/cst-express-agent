import { z } from 'zod';

export const evalMathTool = {
  name: 'eval_math',
  description: 'Evaluate a mathematical expression and return the result.',
  input_schema: z.object({ expr: z.string() }),
  async execute(args: { expr: string }): Promise<{ result: unknown }> {
    const fn = new Function(`return (${args.expr});`);
    return { result: fn() };
  },
};

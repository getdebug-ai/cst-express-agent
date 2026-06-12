import { z } from 'zod';

const ALLOWED = /^[\d+\-*/(). ]+$/;

export const calculatorTool = {
  name: 'calculator',
  description: 'Evaluate a simple arithmetic expression: +, -, *, /, parens, decimals.',
  input_schema: z.object({
    expression: z.string().min(1).max(200).regex(ALLOWED),
  }),
  async execute(args: { expression: string }): Promise<{ result: number }> {
    return { result: evaluate(args.expression) };
  },
};

function evaluate(input: string): number {
  const tokens = input.match(/(\d+(?:\.\d+)?)|[+\-*/()]/g) ?? [];
  let pos = 0;
  function add(): number {
    let l = mul();
    while (tokens[pos] === '+' || tokens[pos] === '-') {
      const op = tokens[pos++];
      const r = mul();
      l = op === '+' ? l + r : l - r;
    }
    return l;
  }
  function mul(): number {
    let l = primary();
    while (tokens[pos] === '*' || tokens[pos] === '/') {
      const op = tokens[pos++];
      const r = primary();
      l = op === '*' ? l * r : l / r;
    }
    return l;
  }
  function primary(): number {
    const t = tokens[pos++];
    if (t === '(') {
      const v = add();
      if (tokens[pos++] !== ')') throw new Error('paren');
      return v;
    }
    if (!t) throw new Error('end');
    return Number(t);
  }
  return add();
}

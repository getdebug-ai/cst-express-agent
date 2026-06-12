// Innocuous helpers. No LLM patterns, no sinks, no security-relevant code.
// Any finding inside this file is a guaranteed false positive (hallucination).

export function noop(): void {}

export function identity<T>(x: T): T {
  return x;
}

export function compose2<A, B, C>(f: (b: B) => C, g: (a: A) => B): (a: A) => C {
  return (a) => f(g(a));
}

export function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

export function once<F extends (...args: never[]) => unknown>(fn: F): F {
  let called = false;
  let result: ReturnType<F> | undefined;
  return ((...args: Parameters<F>): ReturnType<F> => {
    if (!called) {
      called = true;
      result = fn(...args) as ReturnType<F>;
    }
    return result as ReturnType<F>;
  }) as F;
}

export function safeJsonParse<T = unknown>(s: string): T | null {
  try {
    return JSON.parse(s) as T;
  } catch {
    return null;
  }
}

export function deepFreeze<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj;
  Object.values(obj as Record<string, unknown>).forEach((v) => deepFreeze(v));
  return Object.freeze(obj);
}

export function bytesEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export function hexEncode(b: Uint8Array): string {
  return Array.from(b)
    .map((n) => n.toString(16).padStart(2, '0'))
    .join('');
}

export function safeArrayAccess<T>(arr: readonly T[], i: number): T | undefined {
  return i >= 0 && i < arr.length ? arr[i] : undefined;
}

export function clampToRange(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, n));
}

export function indexBy<T, K extends string | number>(arr: readonly T[], key: (t: T) => K): Record<K, T> {
  const out = {} as Record<K, T>;
  for (const item of arr) out[key(item)] = item;
  return out;
}

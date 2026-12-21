import type { FakeContext, RecordedCall, RecordedSet } from './types';

// A canvas 2D context that records every method call and property assignment.
export const createFakeContext = (): FakeContext => {
  const calls: RecordedCall[] = [];
  const sets: RecordedSet[] = [];
  const values = new Map<string, unknown>();
  const gradient = {
    addColorStop: (...args: unknown[]) => {
      calls.push({ name: 'addColorStop', args });
    },
  };

  const ctx = new Proxy(
    {},
    {
      get: (_target, name: string) =>
        values.has(name)
          ? values.get(name)
          : (...args: unknown[]) => {
              calls.push({ name, args });
              return name === 'createRadialGradient' ? gradient : undefined;
            },
      set: (_target, name: string, value) => {
        sets.push({ name, value });
        values.set(name, value);
        return true;
      },
    },
  ) as CanvasRenderingContext2D;

  return { ctx, calls, sets };
};

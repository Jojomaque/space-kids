import { describe, expect, it } from 'bun:test';
import { StarSchema } from './types';

describe('StarSchema', () => {
  it('accepts a star', () => {
    expect(StarSchema.parse({ x: 0.1, y: 0.2, r: 1, p: 3 })).toEqual({
      x: 0.1,
      y: 0.2,
      r: 1,
      p: 3,
    });
  });

  it('rejects a star with a missing field', () => {
    expect(StarSchema.safeParse({ x: 0.1, y: 0.2, r: 1 }).success).toBe(false);
  });
});

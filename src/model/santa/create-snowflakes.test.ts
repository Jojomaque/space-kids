import { describe, expect, it } from 'bun:test';
import { createSnowflakes } from './create-snowflakes';

describe('createSnowflakes', () => {
  it('creates the requested number of flakes', () => {
    expect(createSnowflakes(7, () => 0.5)).toHaveLength(7);
  });

  it('derives size and fall speed from the random source', () => {
    const [flake] = createSnowflakes(1, () => 0.5);
    expect(flake.x).toBe(0.5);
    expect(flake.y).toBe(0.5);
    expect(flake.r).toBeCloseTo(0.5 * 2.5 + 1);
    expect(flake.s).toBeCloseTo(0.5 * 0.6 + 0.3);
  });

  it('uses Math.random by default', () => {
    expect(createSnowflakes(3)).toHaveLength(3);
  });
});

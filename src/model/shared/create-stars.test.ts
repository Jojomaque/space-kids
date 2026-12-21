import { describe, expect, it } from 'bun:test';
import { createStars } from './create-stars';

const sequence = (values: number[]) => {
  let i = 0;
  return () => values[i++ % values.length];
};

describe('createStars', () => {
  it('creates the requested number of stars', () => {
    expect(createStars(5, () => 0.5)).toHaveLength(5);
  });

  it('derives position, radius and phase from the random source', () => {
    const [star] = createStars(1, sequence([0.25, 0.75, 0.5, 0.5]));
    expect(star.x).toBe(0.25);
    expect(star.y).toBe(0.75);
    expect(star.r).toBeCloseTo(0.5 * 1.8 + 0.6);
    expect(star.p).toBeCloseTo(0.5 * Math.PI * 2);
  });

  it('uses Math.random by default and keeps stars inside the unit square', () => {
    createStars(20).forEach((s) => {
      expect(s.x).toBeGreaterThanOrEqual(0);
      expect(s.x).toBeLessThan(1);
      expect(s.y).toBeGreaterThanOrEqual(0);
      expect(s.y).toBeLessThan(1);
    });
  });
});

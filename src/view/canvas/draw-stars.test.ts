import { describe, expect, it } from 'bun:test';
import { callsNamed, createFakeContext } from '../../test-utils';
import { drawStars } from './draw-stars';

const stars = [
  { x: 0.5, y: 0.5, r: 2, p: 0 },
  { x: 0.1, y: 0.2, r: 1, p: 1 },
];

describe('drawStars', () => {
  it('draws one circle per star at its scaled position', () => {
    const fake = createFakeContext();
    drawStars(fake.ctx, stars, 200, 100, 0);
    expect(callsNamed(fake, 'arc').map((c) => c.args)).toEqual([
      [100, 50, 2, 0, Math.PI * 2],
      [20, 20, 1, 0, Math.PI * 2],
    ]);
  });

  it('twinkles with the time', () => {
    const fake = createFakeContext();
    drawStars(fake.ctx, stars, 200, 100, 0);
    expect(fake.sets[0]).toEqual({ name: 'fillStyle', value: 'rgba(255,255,255,0.4)' });
  });

  it('squeezes the stars into part of the height when asked', () => {
    const fake = createFakeContext();
    drawStars(fake.ctx, stars, 200, 100, 0, 0.5);
    expect(callsNamed(fake, 'arc')[0].args[1]).toBe(25);
  });
});

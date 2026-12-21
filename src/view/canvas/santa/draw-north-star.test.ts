import { describe, expect, it } from 'bun:test';
import { callsNamed, createFakeContext } from '../../../test-utils';
import { drawNorthStar } from './draw-north-star';

describe('drawNorthStar', () => {
  it('draws a glow, the star and its label', () => {
    const fake = createFakeContext();
    drawNorthStar(fake.ctx, 1000, 400, 0);
    expect(callsNamed(fake, 'createRadialGradient')).toHaveLength(1);
    expect(callsNamed(fake, 'addColorStop')).toHaveLength(2);
    expect(callsNamed(fake, 'fillText').map((c) => c.args[0])).toEqual([
      '⭐',
      'Polaris (North Star)',
    ]);
  });

  it('pulses the glow with the time', () => {
    const a = createFakeContext();
    const b = createFakeContext();
    drawNorthStar(a.ctx, 1000, 400, 0);
    drawNorthStar(b.ctx, 1000, 400, 314);
    expect(callsNamed(a, 'arc')[0].args[2]).not.toBe(callsNamed(b, 'arc')[0].args[2]);
  });
});

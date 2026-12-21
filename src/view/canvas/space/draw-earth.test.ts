import { describe, expect, it } from 'bun:test';
import { TILT_RAD } from '../../../model';
import { callsNamed, createFakeContext } from '../../../test-utils';
import { drawEarth } from './draw-earth';

describe('drawEarth', () => {
  it('draws the tilted axis and the globe', () => {
    const fake = createFakeContext();
    drawEarth(fake.ctx, 100, 100, 20, 0, false);
    expect(callsNamed(fake, 'rotate')[0].args).toEqual([TILT_RAD]);
    expect(callsNamed(fake, 'lineTo')[0].args).toEqual([0, 33]);
    expect(callsNamed(fake, 'arc')[0].args).toEqual([100, 100, 20, 0, Math.PI * 2]);
  });

  it('shades the night side and places the bird and the owl', () => {
    const fake = createFakeContext();
    drawEarth(fake.ctx, 100, 100, 20, 0, false);
    expect(callsNamed(fake, 'fillText').map((c) => c.args[0])).toEqual(['🐦', '🦉']);
    expect(callsNamed(fake, 'arc')[1].args).toEqual([0, 0, 20.5, 1.57, 4.71]);
  });

  it('draws larger helpers in the close-up', () => {
    const near = createFakeContext();
    const far = createFakeContext();
    drawEarth(near.ctx, 0, 0, 20, 0, true);
    drawEarth(far.ctx, 0, 0, 20, 0, false);
    expect(near.sets.find((s) => s.name === 'font')?.value).toBe('20px sans-serif');
    expect(far.sets.find((s) => s.name === 'font')?.value).toBe('14px sans-serif');
  });
});

import { describe, expect, it } from 'bun:test';
import { callsNamed, createFakeContext } from '../../../test-utils';
import { drawSunAndOrbit } from './draw-sun-and-orbit';

describe('drawSunAndOrbit', () => {
  it('draws the orbit ellipse and the Sun at its centre', () => {
    const fake = createFakeContext();
    drawSunAndOrbit(fake.ctx, 100, 50, 80, 40, 12);
    expect(callsNamed(fake, 'ellipse')[0].args).toEqual([100, 50, 80, 40, 0, 0, Math.PI * 2]);
    expect(callsNamed(fake, 'arc')[0].args).toEqual([100, 50, 12, 0, Math.PI * 2]);
  });
});

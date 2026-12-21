import { describe, expect, it } from 'bun:test';
import { callsNamed, createFakeContext } from '../../../test-utils';
import { drawNorthPoleEarth } from './draw-north-pole-earth';

describe('drawNorthPoleEarth', () => {
  it('draws a guide beam from Earth to the North Star', () => {
    const fake = createFakeContext();
    drawNorthPoleEarth(fake.ctx, 1000, 400);
    expect(callsNamed(fake, 'moveTo')[0].args).toEqual([160, 328]);
    expect(callsNamed(fake, 'lineTo')[0].args).toEqual([780, 72]);
  });

  it('draws Earth with a snowy cap and a label', () => {
    const fake = createFakeContext();
    drawNorthPoleEarth(fake.ctx, 1000, 400);
    expect(callsNamed(fake, 'arc')).toHaveLength(2);
    expect(callsNamed(fake, 'fillText')[0].args[0]).toBe('❄️ North Pole');
  });
});

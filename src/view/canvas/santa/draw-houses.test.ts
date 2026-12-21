import { describe, expect, it } from 'bun:test';
import { callsNamed, createFakeContext } from '../../../test-utils';
import { drawHouses } from './draw-houses';

describe('drawHouses', () => {
  it('draws four houses along the bottom', () => {
    const fake = createFakeContext();
    drawHouses(fake.ctx, 1000, 400);
    expect(callsNamed(fake, 'fillText').map((c) => c.args)).toEqual([
      ['🏠🎄', 420, 382],
      ['🏠🎄', 580, 382],
      ['🏠🎄', 740, 382],
      ['🏠🎄', 880, 382],
    ]);
  });
});

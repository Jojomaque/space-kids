import { describe, expect, it } from 'bun:test';
import { callsNamed, createFakeContext } from '../../../test-utils';
import { drawSnow } from './draw-snow';

describe('drawSnow', () => {
  it('draws one circle per snowflake', () => {
    const fake = createFakeContext();
    drawSnow(fake.ctx, 200, 100, [
      { x: 0.5, y: 0.5, r: 2, s: 0.5 },
      { x: 0.1, y: 0.9, r: 3, s: 0.4 },
    ]);
    expect(callsNamed(fake, 'arc').map((c) => c.args)).toEqual([
      [100, 50, 2, 0, Math.PI * 2],
      [20, 90, 3, 0, Math.PI * 2],
    ]);
  });
});

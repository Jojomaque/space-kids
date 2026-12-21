import { describe, expect, it } from 'bun:test';
import { createSantaState } from '../../../model';
import { callsNamed, createFakeContext } from '../../../test-utils';
import { drawSantaFrame } from './draw-santa-frame';

describe('drawSantaFrame', () => {
  it('draws the whole scene', () => {
    const fake = createFakeContext();
    drawSantaFrame(
      fake.ctx,
      1000,
      400,
      0,
      createSantaState(() => 0.5),
      [{ x: 0.5, y: 0.5, r: 1, p: 0 }],
    );
    const labels = callsNamed(fake, 'fillText').map((c) => c.args[0]);
    expect(labels).toContain('❄️ North Pole');
    expect(labels).toContain('🏠🎄');
    expect(labels).toContain('Polaris (North Star)');
    expect(labels).toContain('🛷🎅');
  });
});

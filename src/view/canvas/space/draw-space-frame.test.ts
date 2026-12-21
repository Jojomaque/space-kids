import { describe, expect, it } from 'bun:test';
import { createSimulation } from '../../../model';
import { callsNamed, createFakeContext } from '../../../test-utils';
import { drawSpaceFrame } from './draw-space-frame';

const stars = [{ x: 0.5, y: 0.5, r: 1, p: 0 }];

describe('drawSpaceFrame', () => {
  it('draws the solar system in the solar view', () => {
    const fake = createFakeContext();
    const sim = createSimulation();
    sim.viewMode = 'solar';
    drawSpaceFrame(fake.ctx, 800, 400, 0, sim, stars);
    expect(callsNamed(fake, 'fillText').map((c) => c.args[0])).toContain('Neptune');
  });

  it('draws Earth and the Moon in the other views', () => {
    const fake = createFakeContext();
    drawSpaceFrame(fake.ctx, 800, 400, 0, createSimulation(), stars);
    expect(callsNamed(fake, 'fillText').map((c) => c.args[0])).toContain('🐦');
  });
});

import { describe, expect, it } from 'bun:test';
import { createSimulation } from '../../../model';
import { callsNamed, createFakeContext } from '../../../test-utils';
import { drawEarthMoon } from './draw-earth-moon';

describe('drawEarthMoon', () => {
  it('draws the Sun, the orbit, Earth and the Moon in the orbit view', () => {
    const fake = createFakeContext();
    drawEarthMoon(fake.ctx, 800, 400, createSimulation());
    expect(callsNamed(fake, 'ellipse')).toHaveLength(1);
    expect(callsNamed(fake, 'arc').length).toBeGreaterThanOrEqual(4);
    expect(callsNamed(fake, 'fillText').map((c) => c.args[0])).toEqual(['🐦', '🦉']);
  });

  it('puts Earth on the orbit at the Earth angle', () => {
    const fake = createFakeContext();
    const sim = createSimulation();
    drawEarthMoon(fake.ctx, 800, 400, sim);
    const globe = callsNamed(fake, 'arc')[1].args;
    expect(globe[0]).toBeCloseTo(400 + Math.cos(sim.earthOrbitAngle) * 288);
  });

  it('shows a large Earth with no orbit in the close-up', () => {
    const fake = createFakeContext();
    const sim = createSimulation();
    sim.viewMode = 'closeup';
    drawEarthMoon(fake.ctx, 800, 400, sim);
    expect(callsNamed(fake, 'ellipse')).toHaveLength(0);
    const globe = callsNamed(fake, 'arc')[0].args;
    expect(globe[0]).toBeCloseTo(800 * 0.46);
    expect(globe[2]).toBeCloseTo(400 * 0.19);
  });
});

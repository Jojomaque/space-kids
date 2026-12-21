import { describe, expect, it } from 'bun:test';
import { createSimulation } from './create-simulation';
import { tickSimulation } from './tick-simulation';

describe('tickSimulation', () => {
  it('advances Earth, its spin and the Moon at the slow rates', () => {
    const sim = createSimulation();
    tickSimulation(sim);
    expect(sim.earthOrbitAngle).toBeCloseTo(0.0022);
    expect(sim.earthSpinAngle).toBeCloseTo(0.025);
    expect(sim.moonOrbitAngle).toBeCloseTo(0.8 + 0.022);
  });

  it('advances faster in normal mode', () => {
    const sim = createSimulation();
    sim.speedMode = 'normal';
    tickSimulation(sim);
    expect(sim.earthOrbitAngle).toBeCloseTo(0.006);
  });

  it('scales each planet by its own speed', () => {
    const sim = createSimulation();
    const before = sim.planets.map((p) => p.angle);
    tickSimulation(sim);
    sim.planets.forEach((p, i) => expect(p.angle).toBeCloseTo(before[i] + 0.0022 * p.speed));
  });

  it('does nothing while paused', () => {
    const sim = createSimulation();
    sim.speedMode = 'pause';
    tickSimulation(sim);
    expect(sim.earthOrbitAngle).toBe(0);
    expect(sim.moonOrbitAngle).toBe(0.8);
  });
});

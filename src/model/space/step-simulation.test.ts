import { describe, expect, it } from 'bun:test';
import { createSimulation } from './create-simulation';
import { stepSimulation } from './step-simulation';

describe('stepSimulation', () => {
  it('pauses and pushes everything one step forward', () => {
    const sim = createSimulation();
    stepSimulation(sim);
    expect(sim.speedMode).toBe('pause');
    expect(sim.earthSpinAngle).toBeCloseTo(1.05);
    expect(sim.moonOrbitAngle).toBeCloseTo(0.8 + 0.35);
    expect(sim.earthOrbitAngle).toBeCloseTo(0.08);
    expect(sim.planets[0].angle).toBeCloseTo(0.3 + 0.08 * 2.4);
  });
});

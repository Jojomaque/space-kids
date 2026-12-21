import { describe, expect, it } from 'vitest';
import { createSimulation } from './create-simulation';
import { lineUpEclipse } from './line-up-eclipse';

describe('lineUpEclipse', () => {
  it('puts the Moon opposite Earth, pauses and returns to the orbit view', () => {
    const sim = createSimulation();
    sim.viewMode = 'solar';
    sim.earthOrbitAngle = 1;
    lineUpEclipse(sim);
    expect(sim.viewMode).toBe('orbit');
    expect(sim.speedMode).toBe('pause');
    expect(sim.moonOrbitAngle).toBeCloseTo(1 + Math.PI);
  });
});

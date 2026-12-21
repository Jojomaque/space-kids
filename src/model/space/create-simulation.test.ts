import { describe, expect, it } from 'bun:test';
import { createSimulation } from './create-simulation';

describe('createSimulation', () => {
  it('starts slow, in the Earth and Moon view', () => {
    const sim = createSimulation();
    expect(sim.speedMode).toBe('slow');
    expect(sim.viewMode).toBe('orbit');
  });

  it('starts with the Moon ahead of Earth', () => {
    const sim = createSimulation();
    expect(sim.earthOrbitAngle).toBe(0);
    expect(sim.earthSpinAngle).toBe(0);
    expect(sim.moonOrbitAngle).toBe(0.8);
    expect(sim.planets).toHaveLength(8);
  });
});

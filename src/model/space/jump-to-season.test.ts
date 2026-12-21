import { describe, expect, it } from 'bun:test';
import { createSimulation } from './create-simulation';
import { jumpToSeason } from './jump-to-season';

describe('jumpToSeason', () => {
  it.each([
    ['summer', Math.PI],
    ['winter', 0],
    ['spring', Math.PI * 0.5],
    ['autumn', Math.PI * 1.5],
  ] as const)('places Earth for %s', (season, angle) => {
    const sim = createSimulation();
    jumpToSeason(sim, season);
    expect(sim.earthOrbitAngle).toBeCloseTo(angle);
    expect(sim.moonOrbitAngle).toBeCloseTo(angle + 0.9);
  });

  it('returns to the orbit view', () => {
    const sim = createSimulation();
    sim.viewMode = 'solar';
    jumpToSeason(sim, 'summer');
    expect(sim.viewMode as string).toBe('orbit');
  });
});

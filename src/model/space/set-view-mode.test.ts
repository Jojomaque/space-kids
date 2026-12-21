import { describe, expect, it } from 'vitest';
import { createSimulation } from './create-simulation';
import { setViewMode } from './set-view-mode';

describe('setViewMode', () => {
  it('stores the new view mode', () => {
    const sim = createSimulation();
    setViewMode(sim, 'solar');
    expect(sim.viewMode).toBe('solar');
  });
});

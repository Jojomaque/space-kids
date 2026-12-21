import { describe, expect, it } from 'bun:test';
import { createSimulation } from './create-simulation';
import { setSpeedMode } from './set-speed-mode';

describe('setSpeedMode', () => {
  it('stores the new speed mode', () => {
    const sim = createSimulation();
    setSpeedMode(sim, 'pause');
    expect(sim.speedMode).toBe('pause');
  });
});

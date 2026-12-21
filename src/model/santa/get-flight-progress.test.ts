import { describe, expect, it } from 'bun:test';
import { createSantaState } from './create-santa-state';
import { getFlightProgress } from './get-flight-progress';

describe('getFlightProgress', () => {
  it('flies outward in stories 1 to 3', () => {
    const state = createSantaState(() => 0.5);
    state.progress = 0.25;
    expect(getFlightProgress(state)).toBe(0.25);
  });

  it('flies back to the North Pole in story 4', () => {
    const state = createSantaState(() => 0.5);
    state.stage = 4;
    state.progress = 0.25;
    expect(getFlightProgress(state)).toBe(0.75);
  });
});

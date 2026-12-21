import { describe, expect, it } from 'bun:test';
import { createSantaState } from './create-santa-state';
import { tickSanta } from './tick-santa';

describe('tickSanta', () => {
  it('moves the sleigh along', () => {
    const state = createSantaState(() => 0.5);
    tickSanta(state);
    expect(state.progress).toBeCloseTo(0.0035);
  });

  it('wraps progress back to the start of the flight', () => {
    const state = createSantaState(() => 0.5);
    state.progress = 0.999;
    tickSanta(state);
    expect(state.progress).toBeLessThan(0.01);
  });

  it('lets the snow fall and wrap around', () => {
    const state = createSantaState(() => 0.5);
    state.snowflakes[0].y = 0.9999;
    tickSanta(state);
    expect(state.snowflakes[0].y).toBeLessThan(0.01);
    expect(state.snowflakes[1].y).toBeCloseTo(0.5 + 0.6 * 0.003);
  });
});

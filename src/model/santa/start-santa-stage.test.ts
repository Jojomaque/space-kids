import { describe, expect, it } from 'bun:test';
import { createSantaState } from './create-santa-state';
import { startSantaStage } from './start-santa-stage';

describe('startSantaStage', () => {
  it('restarts the flight at the chosen story', () => {
    const state = createSantaState(() => 0.5);
    state.progress = 0.6;
    startSantaStage(state, 2);
    expect(state.stage).toBe(2);
    expect(state.progress).toBe(0);
    expect(state.dropPresent).toBe(false);
  });

  it('drops presents only in story 3', () => {
    const state = createSantaState(() => 0.5);
    startSantaStage(state, 3);
    expect(state.dropPresent).toBe(true);
    startSantaStage(state, 4);
    expect(state.dropPresent).toBe(false);
  });
});

import { describe, expect, it } from 'bun:test';
import { createSantaState } from './create-santa-state';

describe('createSantaState', () => {
  it('starts at story 1 with no present falling', () => {
    const state = createSantaState(() => 0.5);
    expect(state.stage).toBe(1);
    expect(state.progress).toBe(0);
    expect(state.dropPresent).toBe(false);
    expect(state.snowflakes).toHaveLength(45);
  });
});

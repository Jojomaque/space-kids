import { describe, expect, it } from 'bun:test';
import { createSantaState } from '../../../model';
import { callsNamed, createFakeContext } from '../../../test-utils';
import { drawSleigh } from './draw-sleigh';

describe('drawSleigh', () => {
  it('draws the sleigh, the reindeer and the red nose', () => {
    const fake = createFakeContext();
    drawSleigh(
      fake.ctx,
      1000,
      400,
      0,
      createSantaState(() => 0.5),
    );
    expect(callsNamed(fake, 'fillText').map((c) => c.args[0])).toEqual(['🛷🎅', '🦌🦌']);
    expect(callsNamed(fake, 'arc')).toHaveLength(2);
  });

  it('flies further along as the story progresses', () => {
    const start = createFakeContext();
    const later = createFakeContext();
    const state = createSantaState(() => 0.5);
    drawSleigh(start.ctx, 1000, 400, 0, state);
    state.progress = 0.5;
    drawSleigh(later.ctx, 1000, 400, 0, state);
    expect(callsNamed(later, 'fillText')[0].args[1]).toBeGreaterThan(
      callsNamed(start, 'fillText')[0].args[1] as number,
    );
  });

  it('flies back towards the North Pole in story 4', () => {
    const out = createFakeContext();
    const back = createFakeContext();
    const state = createSantaState(() => 0.5);
    state.progress = 0.25;
    drawSleigh(out.ctx, 1000, 400, 0, state);
    state.stage = 4;
    drawSleigh(back.ctx, 1000, 400, 0, state);
    expect(callsNamed(back, 'fillText')[0].args[1]).toBeGreaterThan(
      callsNamed(out, 'fillText')[0].args[1] as number,
    );
  });

  it('drops a present only in story 3', () => {
    const none = createFakeContext();
    const drop = createFakeContext();
    const state = createSantaState(() => 0.5);
    drawSleigh(none.ctx, 1000, 400, 0, state);
    state.dropPresent = true;
    drawSleigh(drop.ctx, 1000, 400, 100, state);
    expect(callsNamed(none, 'fillText').map((c) => c.args[0])).not.toContain('🎁');
    expect(callsNamed(drop, 'fillText').map((c) => c.args[0])).toContain('🎁');
  });
});

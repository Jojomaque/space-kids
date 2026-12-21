import { describe, expect, it } from 'bun:test';
import { createSantaState } from './create-santa-state';
import { SantaStageSchema, SantaStateSchema } from './types';

describe('santa schemas', () => {
  it('accepts stages 1 to 4 only', () => {
    [1, 2, 3, 4].forEach((stage) => expect(SantaStageSchema.safeParse(stage).success).toBe(true));
    expect(SantaStageSchema.safeParse(5).success).toBe(false);
    expect(SantaStageSchema.safeParse(0).success).toBe(false);
  });

  it('accepts the state made by createSantaState', () => {
    expect(SantaStateSchema.safeParse(createSantaState(() => 0.5)).success).toBe(true);
  });
});

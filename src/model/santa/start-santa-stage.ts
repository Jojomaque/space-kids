import type { SantaStage, SantaState } from './types';

export const startSantaStage = (state: SantaState, stage: SantaStage): void => {
  state.stage = stage;
  state.progress = 0;
  state.dropPresent = stage === 3;
};

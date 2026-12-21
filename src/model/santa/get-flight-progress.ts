import type { SantaState } from './types';

export const getFlightProgress = (state: SantaState): number =>
  state.stage === 4 ? 1 - state.progress : state.progress;

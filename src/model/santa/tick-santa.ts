import { PROGRESS_STEP, SNOW_FALL_RATE } from './constants';
import type { SantaState } from './types';

export const tickSanta = (state: SantaState): void => {
  state.progress = (state.progress + PROGRESS_STEP) % 1;
  state.snowflakes.forEach((flake) => {
    flake.y = (flake.y + flake.s * SNOW_FALL_RATE) % 1;
  });
};

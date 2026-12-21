import type { Simulation, SpeedMode } from './types';

export const setSpeedMode = (sim: Simulation, mode: SpeedMode): void => {
  sim.speedMode = mode;
};

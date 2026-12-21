import type { Simulation, ViewMode } from './types';

export const setViewMode = (sim: Simulation, mode: ViewMode): void => {
  sim.viewMode = mode;
};

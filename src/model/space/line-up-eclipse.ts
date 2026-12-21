import type { Simulation } from './types';

export const lineUpEclipse = (sim: Simulation): void => {
  sim.viewMode = 'orbit';
  sim.speedMode = 'pause';
  sim.moonOrbitAngle = sim.earthOrbitAngle + Math.PI;
};

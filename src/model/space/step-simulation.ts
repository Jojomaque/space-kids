import { STEP_ADVANCE } from './constants';
import type { Simulation } from './types';

export const stepSimulation = (sim: Simulation): void => {
  sim.speedMode = 'pause';
  sim.earthSpinAngle += STEP_ADVANCE.spin;
  sim.moonOrbitAngle += STEP_ADVANCE.moon;
  sim.earthOrbitAngle += STEP_ADVANCE.orbit;
  sim.planets.forEach((planet) => {
    planet.angle += STEP_ADVANCE.orbit * planet.speed;
  });
};

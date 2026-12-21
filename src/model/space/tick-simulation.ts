import { SPEED_RATES } from './constants';
import type { Simulation } from './types';

export const tickSimulation = (sim: Simulation): void => {
  const rates = SPEED_RATES[sim.speedMode];
  sim.earthOrbitAngle += rates.orbit;
  sim.earthSpinAngle += rates.spin;
  sim.moonOrbitAngle += rates.moon;
  sim.planets.forEach((planet) => {
    planet.angle += rates.orbit * planet.speed;
  });
};

import { INITIAL_MOON_ANGLE } from './constants';
import { createPlanets } from './create-planets';
import type { Simulation } from './types';

export const createSimulation = (): Simulation => ({
  speedMode: 'slow',
  viewMode: 'orbit',
  earthOrbitAngle: 0,
  earthSpinAngle: 0,
  moonOrbitAngle: INITIAL_MOON_ANGLE,
  planets: createPlanets(),
});

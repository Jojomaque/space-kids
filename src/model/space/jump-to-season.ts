import { SEASON_MOON_OFFSET, SEASON_ORBIT_ANGLES } from './constants';
import type { Season, Simulation } from './types';

export const jumpToSeason = (sim: Simulation, season: Season): void => {
  sim.viewMode = 'orbit';
  sim.earthOrbitAngle = SEASON_ORBIT_ANGLES[season];
  sim.moonOrbitAngle = sim.earthOrbitAngle + SEASON_MOON_OFFSET;
};

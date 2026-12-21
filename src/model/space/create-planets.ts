import { PLANET_TEMPLATES } from './constants';
import type { Planet } from './types';

export const createPlanets = (): Planet[] => PLANET_TEMPLATES.map((planet) => ({ ...planet }));

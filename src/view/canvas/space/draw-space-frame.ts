import type { Simulation, Star } from '../../../model';
import { drawStars } from '../draw-stars';
import { drawEarthMoon } from './draw-earth-moon';
import { drawSolarSystem } from './draw-solar-system';

export const drawSpaceFrame = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  sim: Simulation,
  stars: readonly Star[],
): void => {
  drawStars(ctx, stars, width, height, time);
  if (sim.viewMode === 'solar') drawSolarSystem(ctx, width, height, sim.planets);
  else drawEarthMoon(ctx, width, height, sim);
};

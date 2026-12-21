import type { SantaState, Star } from '../../../model';
import { drawStars } from '../draw-stars';
import { drawHouses } from './draw-houses';
import { drawNorthPoleEarth } from './draw-north-pole-earth';
import { drawNorthStar } from './draw-north-star';
import { drawSleigh } from './draw-sleigh';
import { drawSnow } from './draw-snow';

export const drawSantaFrame = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: SantaState,
  stars: readonly Star[],
): void => {
  drawStars(ctx, stars, width, height, time, 0.85);
  drawNorthPoleEarth(ctx, width, height);
  drawHouses(ctx, width, height);
  drawNorthStar(ctx, width, height, time);
  drawSleigh(ctx, width, height, time, state);
  drawSnow(ctx, width, height, state.snowflakes);
};

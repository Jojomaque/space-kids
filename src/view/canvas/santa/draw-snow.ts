import { TWO_PI, type Snowflake } from '../../../model';

export const drawSnow = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  snowflakes: readonly Snowflake[],
): void => {
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  snowflakes.forEach((flake) => {
    ctx.beginPath();
    ctx.arc(flake.x * width, flake.y * height, flake.r, 0, TWO_PI);
    ctx.fill();
  });
};

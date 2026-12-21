import { TWO_PI, type Star } from '../../model';

export const drawStars = (
  ctx: CanvasRenderingContext2D,
  stars: readonly Star[],
  width: number,
  height: number,
  time: number,
  heightScale = 1,
): void => {
  stars.forEach((star) => {
    ctx.fillStyle = `rgba(255,255,255,${0.4 + 0.5 * Math.sin(time * 0.002 + star.p)})`;
    ctx.beginPath();
    ctx.arc(star.x * width, star.y * height * heightScale, star.r, 0, TWO_PI);
    ctx.fill();
  });
};

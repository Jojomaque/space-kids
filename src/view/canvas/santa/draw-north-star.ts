import { TWO_PI } from '../../../model';
import { NORTH_STAR } from './constants';

export const drawNorthStar = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
): void => {
  const x = width * NORTH_STAR.x;
  const y = height * NORTH_STAR.y;
  const pulse = 18 + Math.sin(time * 0.005) * 4;
  const glow = ctx.createRadialGradient(x, y, 2, x, y, pulse * 2.2);
  glow.addColorStop(0, 'rgba(255,250,180,0.95)');
  glow.addColorStop(1, 'rgba(255,220,70,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, pulse * 2.2, 0, TWO_PI);
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.font = '34px sans-serif';
  ctx.fillText('⭐', x, y + 10);
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('Polaris (North Star)', x, y - 26);
};

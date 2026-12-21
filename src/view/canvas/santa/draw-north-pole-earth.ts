import { TWO_PI } from '../../../model';
import { NORTH_STAR } from './constants';

export const drawNorthPoleEarth = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
): void => {
  const x = width * 0.16;
  const y = height * 0.82;
  const radius = Math.min(width, height) * 0.16;

  // Guide beam from the North Pole to Polaris
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(width * NORTH_STAR.x, height * NORTH_STAR.y);
  ctx.stroke();

  // Earth and its snowy North Pole cap
  ctx.fillStyle = '#1d4ed8';
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, TWO_PI);
  ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(x, y, radius, -2.3, -0.6);
  ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('❄️ North Pole', x, y - radius - 10);
};

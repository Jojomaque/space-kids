import { TWO_PI } from '../../../model';

export const drawSunAndOrbit = (
  ctx: CanvasRenderingContext2D,
  sunX: number,
  sunY: number,
  radiusX: number,
  radiusY: number,
  sunRadius: number,
): void => {
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(148,163,184,0.32)';
  ctx.beginPath();
  ctx.ellipse(sunX, sunY, radiusX, radiusY, 0, 0, TWO_PI);
  ctx.stroke();
  ctx.fillStyle = '#ffcf33';
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunRadius, 0, TWO_PI);
  ctx.fill();
};

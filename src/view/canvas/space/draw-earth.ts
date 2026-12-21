import { TILT_RAD, TWO_PI } from '../../../model';

export const drawEarth = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  sunAngle: number,
  closeUp: boolean,
): void => {
  // Tilted axis
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(TILT_RAD);
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -radius * 1.65);
  ctx.lineTo(0, radius * 1.65);
  ctx.stroke();
  ctx.restore();

  // Globe
  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, TWO_PI);
  ctx.fill();

  // Night side, facing away from the Sun, with the Morning Bird and Sleepy Owl
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sunAngle);
  ctx.fillStyle = 'rgba(5,10,30,0.62)';
  ctx.beginPath();
  ctx.arc(0, 0, radius + 0.5, 1.57, 4.71);
  ctx.fill();
  ctx.font = closeUp ? '20px sans-serif' : '14px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.save();
  ctx.translate(radius * 0.52, 0);
  ctx.rotate(-sunAngle);
  ctx.fillText('🐦', 0, 0);
  ctx.restore();
  ctx.save();
  ctx.translate(-radius * 0.52, 0);
  ctx.rotate(-sunAngle);
  ctx.fillText('🦉', 0, 0);
  ctx.restore();
  ctx.restore();
};

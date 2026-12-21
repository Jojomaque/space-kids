import { TWO_PI, getFlightProgress, type SantaState } from '../../../model';

export const drawSleigh = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  state: SantaState,
): void => {
  const p = getFlightProgress(state);
  const x = width * (0.25 + p * 0.52);
  const y = height * (0.58 - p * 0.34) + Math.sin(time * 0.004) * 8;

  // Golden stardust trail
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x - 55, y + 6);
  ctx.lineTo(x - 12, y);
  ctx.stroke();

  // Sleigh and reindeer
  ctx.textAlign = 'center';
  ctx.font = '28px sans-serif';
  ctx.fillText('🛷🎅', x - 28, y);
  ctx.fillText('🦌🦌', x + 26, y - 6);

  // Rudolph's glowing red nose
  const noseX = x + 54;
  const noseY = y - 14;
  ctx.fillStyle = 'rgba(239, 68, 68, 0.45)';
  ctx.beginPath();
  ctx.arc(noseX, noseY, 10, 0, TWO_PI);
  ctx.fill();
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(noseX, noseY, 4.5, 0, TWO_PI);
  ctx.fill();

  // Present dropping in story 3
  if (state.dropPresent) {
    const dropY = y + 20 + ((time * 0.08) % (height - y - 45));
    ctx.font = '22px sans-serif';
    ctx.fillText('🎁', x - 15, dropY);
  }
};

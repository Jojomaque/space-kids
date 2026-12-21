import { TWO_PI, type Planet } from '../../../model';

export const drawSolarSystem = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  planets: readonly Planet[],
): void => {
  const sx = width * 0.5;
  const sy = height * 0.5;
  const maxRx = Math.min(width * 0.45, 390);
  const maxRy = Math.min(height * 0.43, 195);

  ctx.fillStyle = '#ffcf33';
  ctx.beginPath();
  ctx.arc(sx, sy, 22, 0, TWO_PI);
  ctx.fill();

  planets.forEach((planet) => {
    const rx = maxRx * planet.dist;
    const ry = maxRy * planet.dist;
    ctx.lineWidth = 1;
    ctx.strokeStyle = planet.isEarth ? 'rgba(96,165,250,0.5)' : 'rgba(148,163,184,0.22)';
    ctx.beginPath();
    ctx.ellipse(sx, sy, rx, ry, 0, 0, TWO_PI);
    ctx.stroke();

    const px = sx + Math.cos(planet.angle) * rx;
    const py = sy + Math.sin(planet.angle) * ry;
    if (planet.hasRing) {
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(px, py, planet.r * 1.9, planet.r * 0.65, -0.35, 0, TWO_PI);
      ctx.stroke();
    }
    ctx.fillStyle = planet.color;
    ctx.beginPath();
    ctx.arc(px, py, planet.r, 0, TWO_PI);
    ctx.fill();

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(planet.isEarth ? '🌍 Earth' : planet.name, px, py - planet.r - 6);
  });
};

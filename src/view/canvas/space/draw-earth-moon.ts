import { TWO_PI, type Simulation } from '../../../model';
import { drawEarth } from './draw-earth';
import { drawSunAndOrbit } from './draw-sun-and-orbit';

export const drawEarthMoon = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  sim: Simulation,
): void => {
  const orbit = sim.viewMode === 'orbit';
  const size = Math.min(width, height);
  const sunX = orbit ? width * 0.5 : -width * 0.25;
  const sunY = height * 0.5;
  const radiusX = Math.min(width * 0.36, 300);
  const radiusY = Math.min(height * 0.34, 180);
  const earthX = orbit ? sunX + Math.cos(sim.earthOrbitAngle) * radiusX : width * 0.46;
  const earthY = orbit ? sunY + Math.sin(sim.earthOrbitAngle) * radiusY : height * 0.5;
  const earthRadius = orbit ? size * 0.058 : size * 0.19;
  const moonDistance = orbit ? size * 0.13 : size * 0.36;
  const moonX = earthX + Math.cos(sim.moonOrbitAngle) * moonDistance;
  const moonY = earthY + Math.sin(sim.moonOrbitAngle) * moonDistance;

  if (orbit) drawSunAndOrbit(ctx, sunX, sunY, radiusX, radiusY, size * 0.095);
  drawEarth(
    ctx,
    earthX,
    earthY,
    earthRadius,
    Math.atan2(sunY - earthY, sunX - earthX),
    sim.viewMode === 'closeup',
  );

  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.arc(moonX, moonY, earthRadius * 0.35, 0, TWO_PI);
  ctx.fill();
};

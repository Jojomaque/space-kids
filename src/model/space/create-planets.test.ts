import { describe, expect, it } from 'bun:test';
import { createPlanets } from './create-planets';

describe('createPlanets', () => {
  it('returns the eight planets, Earth third', () => {
    const planets = createPlanets();
    expect(planets).toHaveLength(8);
    expect(planets[2].name).toBe('Earth');
    expect(planets[2].isEarth).toBe(true);
  });

  it('returns fresh copies so animating one set does not change the next', () => {
    const first = createPlanets();
    first[0].angle = 99;
    expect(createPlanets()[0].angle).toBe(0.3);
  });
});

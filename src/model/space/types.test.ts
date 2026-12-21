import { describe, expect, it } from 'bun:test';
import { createSimulation } from './create-simulation';
import {
  PlanetSchema,
  SeasonSchema,
  SimulationSchema,
  SpeedModeSchema,
  ViewModeSchema,
} from './types';

describe('space schemas', () => {
  it('accepts the known speed modes, views and seasons only', () => {
    expect(SpeedModeSchema.options).toEqual(['slow', 'normal', 'pause']);
    expect(ViewModeSchema.options).toEqual(['orbit', 'closeup', 'solar']);
    expect(SeasonSchema.options).toEqual(['spring', 'summer', 'autumn', 'winter']);
    expect(SpeedModeSchema.safeParse('fast').success).toBe(false);
  });

  it('accepts a planet with optional flags', () => {
    const planet = {
      name: 'Saturn',
      dist: 0.7,
      r: 12,
      color: '#fde047',
      speed: 0.3,
      angle: 5.1,
      hasRing: true,
    };
    expect(PlanetSchema.parse(planet)).toEqual(planet);
  });

  it('rejects a planet with a non-numeric distance', () => {
    expect(
      PlanetSchema.safeParse({ name: 'X', dist: 'far', r: 1, color: '#fff', speed: 1, angle: 0 })
        .success,
    ).toBe(false);
  });

  it('accepts the state made by createSimulation', () => {
    expect(SimulationSchema.safeParse(createSimulation()).success).toBe(true);
  });
});

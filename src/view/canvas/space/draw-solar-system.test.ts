import { describe, expect, it } from 'bun:test';
import { createPlanets } from '../../../model';
import { callsNamed, createFakeContext } from '../../../test-utils';
import { drawSolarSystem } from './draw-solar-system';

describe('drawSolarSystem', () => {
  it('draws an orbit for every planet plus the ring of Saturn', () => {
    const fake = createFakeContext();
    drawSolarSystem(fake.ctx, 800, 400, createPlanets());
    expect(callsNamed(fake, 'ellipse')).toHaveLength(9);
  });

  it('labels the planets and calls Earth by its friendly name', () => {
    const fake = createFakeContext();
    drawSolarSystem(fake.ctx, 800, 400, createPlanets());
    const labels = callsNamed(fake, 'fillText').map((c) => c.args[0]);
    expect(labels).toContain('Mercury');
    expect(labels).toContain('🌍 Earth');
    expect(labels).toHaveLength(8);
  });

  it('draws the Sun in the middle', () => {
    const fake = createFakeContext();
    drawSolarSystem(fake.ctx, 800, 400, []);
    expect(callsNamed(fake, 'arc')[0].args).toEqual([400, 200, 22, 0, Math.PI * 2]);
  });
});

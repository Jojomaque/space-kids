import { describe, expect, it } from 'bun:test';
import { createDefaultCanvasDeps } from './create-default-canvas-deps';

describe('createDefaultCanvasDeps', () => {
  it('asks the canvas element for a 2D context', () => {
    const canvas = document.createElement('canvas');
    const deps = createDefaultCanvasDeps();
    expect(() => deps.getContext(canvas)).not.toThrow();
  });

  it('measures an element by its client size', () => {
    const element = document.createElement('div');
    expect(createDefaultCanvasDeps().measure(element)).toEqual({ width: 0, height: 0 });
  });

  it('reports a pixel ratio of at least 1', () => {
    expect(createDefaultCanvasDeps().getPixelRatio()).toBeGreaterThanOrEqual(1);
  });

  it('schedules and cancels animation frames', async () => {
    const deps = createDefaultCanvasDeps();
    const fired = await new Promise<boolean>((resolve) => {
      deps.requestFrame(() => resolve(true));
    });
    expect(fired).toBe(true);
    expect(() => deps.cancelFrame(deps.requestFrame(() => {}))).not.toThrow();
  });

  it('observes resizes and stops on request', () => {
    const element = document.createElement('div');
    const stop = createDefaultCanvasDeps().observeResize(element, () => {});
    expect(() => stop()).not.toThrow();
  });
});

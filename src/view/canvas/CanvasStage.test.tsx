import { describe, expect, it, mock } from 'bun:test';
import { render } from '@testing-library/react';
import { createFakeCanvasDeps } from '../../test-utils';
import { CanvasStage } from './CanvasStage';

const setup = createFakeCanvasDeps;

describe('CanvasStage', () => {
  it('sizes the canvas for the pixel ratio and applies the transform', () => {
    const t = setup();
    const { container } = render(<CanvasStage label="demo" onFrame={() => {}} deps={t.deps} />);
    const canvas = container.querySelector('canvas');
    expect(canvas?.width).toBe(600);
    expect(canvas?.height).toBe(400);
    expect(t.fake.calls).toContainEqual({ name: 'setTransform', args: [2, 0, 0, 2, 0, 0] });
    expect(canvas?.getAttribute('aria-label')).toBe('demo');
  });

  it('clears the canvas and hands each frame to onFrame, then asks for the next frame', () => {
    const t = setup();
    const onFrame = mock((..._args: unknown[]) => {});
    render(<CanvasStage label="demo" onFrame={onFrame} deps={t.deps} />);
    expect(t.frames).toHaveLength(1);
    t.frames[0](16);
    expect(t.fake.calls).toContainEqual({ name: 'clearRect', args: [0, 0, 300, 200] });
    expect(onFrame).toHaveBeenCalledWith(t.fake.ctx, 300, 200, 16);
    expect(t.frames).toHaveLength(2);
  });

  it('skips drawing while the wrapper has no width', () => {
    const t = setup({ width: 0, height: 0 });
    const onFrame = mock((..._args: unknown[]) => {});
    render(<CanvasStage label="demo" onFrame={onFrame} deps={t.deps} />);
    t.frames[0](16);
    expect(onFrame).not.toHaveBeenCalled();
    expect(t.frames).toHaveLength(2);
  });

  it('resizes the canvas when the wrapper changes size', () => {
    const t = setup();
    const { container } = render(<CanvasStage label="demo" onFrame={() => {}} deps={t.deps} />);
    t.setSize({ width: 500, height: 250 });
    t.resize();
    expect(container.querySelector('canvas')?.width).toBe(1000);
    expect(container.querySelector('canvas')?.height).toBe(500);
  });

  it('keeps the canvas size when the wrapper measures zero', () => {
    const t = setup();
    const { container } = render(<CanvasStage label="demo" onFrame={() => {}} deps={t.deps} />);
    t.setSize({ width: 0, height: 0 });
    t.resize();
    expect(container.querySelector('canvas')?.width).toBe(600);
  });

  it('does nothing when no 2D context is available', () => {
    const t = setup();
    render(
      <CanvasStage label="demo" onFrame={() => {}} deps={{ ...t.deps, getContext: () => null }} />,
    );
    expect(t.frames).toHaveLength(0);
  });

  it('stops the loop and the resize observer on unmount', () => {
    const t = setup();
    const { unmount } = render(<CanvasStage label="demo" onFrame={() => {}} deps={t.deps} />);
    unmount();
    expect(t.cancelFrame).toHaveBeenCalledTimes(1);
    expect(t.stopObserving).toHaveBeenCalledTimes(1);
  });

  it('draws with the latest onFrame after a re-render', () => {
    const t = setup();
    const first = mock((..._args: unknown[]) => {});
    const second = mock((..._args: unknown[]) => {});
    const { rerender } = render(<CanvasStage label="demo" onFrame={first} deps={t.deps} />);
    rerender(<CanvasStage label="demo" onFrame={second} deps={t.deps} />);
    t.frames[0](1);
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalled();
  });
});

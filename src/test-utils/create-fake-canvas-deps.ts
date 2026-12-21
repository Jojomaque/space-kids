import { mock } from 'bun:test';
import type { CanvasDeps } from '../view/canvas';
import { createFakeContext } from './create-fake-context';

type Size = { width: number; height: number };

// Browser APIs for CanvasStage that do nothing until a test drives them.
export const createFakeCanvasDeps = (size: Size = { width: 300, height: 200 }) => {
  const fake = createFakeContext();
  const frames: FrameRequestCallback[] = [];
  const cancelFrame = mock((_handle: number) => {});
  const stopObserving = mock(() => {});
  let resize = () => {};
  let measured = size;
  const deps: CanvasDeps = {
    getContext: () => fake.ctx,
    requestFrame: (callback) => frames.push(callback),
    cancelFrame,
    observeResize: (_element, onResize) => {
      resize = onResize;
      return stopObserving;
    },
    measure: () => measured,
    getPixelRatio: () => 2,
  };
  return {
    fake,
    frames,
    cancelFrame,
    stopObserving,
    deps,
    resize: () => resize(),
    setSize: (next: Size) => {
      measured = next;
    },
  };
};

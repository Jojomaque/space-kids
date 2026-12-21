import type { CanvasDeps } from './types';

export const createDefaultCanvasDeps = (): Required<CanvasDeps> => ({
  getContext: (canvas) => canvas.getContext('2d'),
  requestFrame: (callback) => window.requestAnimationFrame(callback),
  cancelFrame: (handle) => window.cancelAnimationFrame(handle),
  observeResize: (element, onResize) => {
    const observer = new ResizeObserver(onResize);
    observer.observe(element);
    return () => observer.disconnect();
  },
  measure: (element) => ({ width: element.clientWidth, height: element.clientHeight }),
  getPixelRatio: () => window.devicePixelRatio || 1,
});

export type FrameHandler = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
) => void;

export type CanvasSize = { width: number; height: number };

// Every browser API the canvas touches, so tests can substitute them.
export type CanvasDeps = {
  getContext?: (canvas: HTMLCanvasElement) => CanvasRenderingContext2D | null;
  requestFrame?: (callback: FrameRequestCallback) => number;
  cancelFrame?: (handle: number) => void;
  observeResize?: (element: Element, onResize: () => void) => () => void;
  measure?: (element: HTMLElement) => CanvasSize;
  getPixelRatio?: () => number;
};

export type FrameHandler = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
) => void;

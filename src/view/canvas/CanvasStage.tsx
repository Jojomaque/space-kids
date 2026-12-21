import { useEffect, useRef } from 'react';
import { createDefaultCanvasDeps } from './create-default-canvas-deps';
import type { CanvasDeps, FrameHandler } from './types';

type CanvasStageProps = { label: string; onFrame: FrameHandler; deps?: CanvasDeps };

export const CanvasStage = ({ label, onFrame, deps }: CanvasStageProps) => {
  const wrapper = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef({ onFrame, deps });

  useEffect(() => {
    latest.current = { onFrame, deps };
  });

  useEffect(() => {
    const box = wrapper.current;
    const surface = canvas.current;
    if (!box || !surface) return;
    const { getContext, requestFrame, cancelFrame, observeResize, measure, getPixelRatio } = {
      ...createDefaultCanvasDeps(),
      ...latest.current.deps,
    };
    const ctx = getContext(surface);
    if (!ctx) return;

    const resize = () => {
      const ratio = getPixelRatio();
      const { width, height } = measure(box);
      if (width > 0) {
        surface.width = width * ratio;
        surface.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      }
    };
    resize();
    const stopObserving = observeResize(box, resize);

    let handle = 0;
    const loop = (time: number) => {
      const { width, height } = measure(box);
      if (width) {
        ctx.clearRect(0, 0, width, height);
        latest.current.onFrame(ctx, width, height, time);
      }
      handle = requestFrame(loop);
    };
    handle = requestFrame(loop);

    return () => {
      cancelFrame(handle);
      stopObserving();
    };
  }, []);

  return (
    <div
      ref={wrapper}
      className="mb-3 h-[420px] w-full overflow-hidden rounded-3xl border-[3px] border-[#2b4480] bg-[#060b1e]"
    >
      <canvas ref={canvas} role="img" aria-label={label} className="block h-full w-full" />
    </div>
  );
};

import { useEffect, useRef } from 'react';
import type { FrameHandler } from './types';

type CanvasStageProps = { label: string; onFrame: FrameHandler };

export const CanvasStage = ({ label, onFrame }: CanvasStageProps) => {
  const wrapper = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const latestFrame = useRef(onFrame);

  useEffect(() => {
    latestFrame.current = onFrame;
  });

  useEffect(() => {
    const box = wrapper.current;
    const surface = canvas.current;
    const ctx = surface?.getContext('2d');
    if (!box || !surface || !ctx) return;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      const { width, height } = box.getBoundingClientRect();
      if (width > 0) {
        surface.width = width * ratio;
        surface.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      }
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(box);

    let handle = 0;
    const loop = (time: number) => {
      const width = box.clientWidth;
      const height = box.clientHeight;
      if (width) {
        ctx.clearRect(0, 0, width, height);
        latestFrame.current(ctx, width, height, time);
      }
      handle = requestAnimationFrame(loop);
    };
    handle = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(handle);
      observer.disconnect();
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

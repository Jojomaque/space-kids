import { HOUSE_POSITIONS } from './constants';

export const drawHouses = (ctx: CanvasRenderingContext2D, width: number, height: number): void => {
  ctx.font = '26px sans-serif';
  ctx.textAlign = 'center';
  HOUSE_POSITIONS.forEach((position) => {
    ctx.fillText('🏠🎄', width * position, height - 18);
  });
};

import { TWO_PI } from './constants';
import type { RandomFn, Star } from './types';

export const createStars = (count: number, random: RandomFn = Math.random): Star[] =>
  Array.from({ length: count }, () => ({
    x: random(),
    y: random(),
    r: random() * 1.8 + 0.6,
    p: random() * TWO_PI,
  }));

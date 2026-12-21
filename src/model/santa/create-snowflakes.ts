import type { RandomFn } from '../shared';
import type { Snowflake } from './types';

export const createSnowflakes = (count: number, random: RandomFn = Math.random): Snowflake[] =>
  Array.from({ length: count }, () => ({
    x: random(),
    y: random(),
    r: random() * 2.5 + 1,
    s: random() * 0.6 + 0.3,
  }));

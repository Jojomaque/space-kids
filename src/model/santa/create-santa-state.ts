import type { RandomFn } from '../shared';
import { SNOWFLAKE_COUNT } from './constants';
import { createSnowflakes } from './create-snowflakes';
import type { SantaState } from './types';

export const createSantaState = (random: RandomFn = Math.random): SantaState => ({
  stage: 1,
  progress: 0,
  dropPresent: false,
  snowflakes: createSnowflakes(SNOWFLAKE_COUNT, random),
});

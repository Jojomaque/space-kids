export type SantaStage = 1 | 2 | 3 | 4;

export type Snowflake = { x: number; y: number; r: number; s: number };

export type SantaState = {
  stage: SantaStage;
  progress: number;
  dropPresent: boolean;
  snowflakes: Snowflake[];
};

import { z } from 'zod';

export const SantaStageSchema = z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]);
export type SantaStage = z.infer<typeof SantaStageSchema>;

export const SnowflakeSchema = z.object({
  x: z.number(),
  y: z.number(),
  r: z.number(),
  s: z.number(),
});
export type Snowflake = z.infer<typeof SnowflakeSchema>;

export const SantaStateSchema = z.object({
  stage: SantaStageSchema,
  progress: z.number(),
  dropPresent: z.boolean(),
  snowflakes: z.array(SnowflakeSchema),
});
export type SantaState = z.infer<typeof SantaStateSchema>;

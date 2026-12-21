import { z } from 'zod';

export type RandomFn = () => number;

export const StarSchema = z.object({ x: z.number(), y: z.number(), r: z.number(), p: z.number() });
export type Star = z.infer<typeof StarSchema>;

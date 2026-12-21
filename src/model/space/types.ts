import { z } from 'zod';

export const SpeedModeSchema = z.enum(['slow', 'normal', 'pause']);
export type SpeedMode = z.infer<typeof SpeedModeSchema>;

export const ViewModeSchema = z.enum(['orbit', 'closeup', 'solar']);
export type ViewMode = z.infer<typeof ViewModeSchema>;

export const SeasonSchema = z.enum(['spring', 'summer', 'autumn', 'winter']);
export type Season = z.infer<typeof SeasonSchema>;

export const PlanetSchema = z.object({
  name: z.string(),
  dist: z.number(),
  r: z.number(),
  color: z.string(),
  speed: z.number(),
  angle: z.number(),
  isEarth: z.boolean().optional(),
  hasRing: z.boolean().optional(),
});
export type Planet = z.infer<typeof PlanetSchema>;

export const SimulationSchema = z.object({
  speedMode: SpeedModeSchema,
  viewMode: ViewModeSchema,
  earthOrbitAngle: z.number(),
  earthSpinAngle: z.number(),
  moonOrbitAngle: z.number(),
  planets: z.array(PlanetSchema),
});
export type Simulation = z.infer<typeof SimulationSchema>;

export const SpeedRatesSchema = z.object({ orbit: z.number(), spin: z.number(), moon: z.number() });
export type SpeedRates = z.infer<typeof SpeedRatesSchema>;

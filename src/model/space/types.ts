export type SpeedMode = 'slow' | 'normal' | 'pause';
export type ViewMode = 'orbit' | 'closeup' | 'solar';
export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export type Planet = {
  name: string;
  dist: number;
  r: number;
  color: string;
  speed: number;
  angle: number;
  isEarth?: boolean;
  hasRing?: boolean;
};

export type Simulation = {
  speedMode: SpeedMode;
  viewMode: ViewMode;
  earthOrbitAngle: number;
  earthSpinAngle: number;
  moonOrbitAngle: number;
  planets: Planet[];
};

export type SpeedRates = { orbit: number; spin: number; moon: number };

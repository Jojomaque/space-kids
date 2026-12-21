import type { RefObject } from 'react';
import type { Season, Simulation, SpeedMode, ViewMode } from '../../model';

export type SpaceViewModel = {
  simulation: RefObject<Simulation | null>;
  speedMode: SpeedMode;
  viewMode: ViewMode;
  caption: string;
  setSpeed: (mode: SpeedMode) => void;
  setView: (mode: ViewMode) => void;
  stepForward: () => void;
  triggerEclipse: () => void;
  jumpSeason: (season: Season) => void;
  tick: () => void;
};

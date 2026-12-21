import type { RefObject } from 'react';
import type { SantaStage, SantaState } from '../../model';

export type SantaViewModel = {
  story: RefObject<SantaState | null>;
  caption: string;
  startStage: (stage: SantaStage) => void;
  tick: () => void;
};

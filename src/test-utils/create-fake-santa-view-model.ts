import { mock } from 'bun:test';
import { createSantaState } from '../model';
import type { SantaViewModel } from '../viewmodel';

export const createFakeSantaViewModel = () => {
  const startStage = mock((_stage: Parameters<SantaViewModel['startStage']>[0]) => {});
  const tick = mock(() => {});
  const viewModel: SantaViewModel = {
    story: { current: createSantaState(() => 0.5) },
    caption: 'santa caption',
    startStage,
    tick,
  };
  return { viewModel, startStage, tick };
};

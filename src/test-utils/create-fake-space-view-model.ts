import { mock } from 'bun:test';
import { createSimulation } from '../model';
import type { SpaceViewModel } from '../viewmodel';

export const createFakeSpaceViewModel = (overrides: Partial<SpaceViewModel> = {}) => {
  const actions = {
    setSpeed: mock((_mode: Parameters<SpaceViewModel['setSpeed']>[0]) => {}),
    setView: mock((_mode: Parameters<SpaceViewModel['setView']>[0]) => {}),
    stepForward: mock(() => {}),
    triggerEclipse: mock(() => {}),
    jumpSeason: mock((_season: Parameters<SpaceViewModel['jumpSeason']>[0]) => {}),
    tick: mock(() => {}),
  };
  const viewModel: SpaceViewModel = {
    simulation: { current: createSimulation() },
    speedMode: 'slow',
    viewMode: 'orbit',
    caption: 'space caption',
    ...actions,
    ...overrides,
  };
  return { viewModel, ...actions };
};

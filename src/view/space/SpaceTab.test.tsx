import { describe, expect, it } from 'bun:test';
import { render } from '@testing-library/react';
import {
  callsNamed,
  createFakeCanvasDeps,
  createFakeQuizViewModel,
  createFakeSound,
  createFakeSpaceViewModel,
} from '../../test-utils';
import { SpaceTab } from './SpaceTab';

const stars = [{ x: 0.5, y: 0.5, r: 1, p: 0 }];

const setup = (overrides = {}) => {
  const canvas = createFakeCanvasDeps();
  const space = createFakeSpaceViewModel(overrides);
  const view = render(
    <SpaceTab
      space={space.viewModel}
      sound={createFakeSound().sound}
      quiz={createFakeQuizViewModel().viewModel}
      stars={stars}
      canvasDeps={canvas.deps}
    />,
  );
  return { canvas, space, ...view };
};

describe('SpaceTab', () => {
  it('shows the title, the caption, the controls and the quiz', () => {
    const { getByRole, getByText } = setup();
    expect(getByRole('heading', { name: /Storybook Explorer/ })).toBeTruthy();
    expect(getByText('space caption')).toBeTruthy();
    expect(getByText(/Super Slow/)).toBeTruthy();
    expect(getByText(/Jump to Season/)).toBeTruthy();
    expect(getByRole('heading', { name: /Space Picture Quiz/ })).toBeTruthy();
  });

  it('moves the simulation and draws it on every frame', () => {
    const { canvas, space } = setup();
    canvas.frames[0](16);
    expect(space.tick).toHaveBeenCalledTimes(1);
    expect(callsNamed(canvas.fake, 'arc').length).toBeGreaterThan(0);
  });

  it('draws nothing while there is no simulation', () => {
    const { canvas, space } = setup({ simulation: { current: null } });
    canvas.frames[0](16);
    expect(space.tick).toHaveBeenCalledTimes(1);
    expect(callsNamed(canvas.fake, 'arc')).toHaveLength(0);
  });
});

import { describe, expect, it } from 'bun:test';
import { render } from '@testing-library/react';
import {
  callsNamed,
  createFakeCanvasDeps,
  createFakeQuizViewModel,
  createFakeSantaViewModel,
} from '../../test-utils';
import { SantaTab } from './SantaTab';

const stars = [{ x: 0.5, y: 0.5, r: 1, p: 0 }];

const setup = (story = true) => {
  const canvas = createFakeCanvasDeps();
  const santa = createFakeSantaViewModel();
  if (!story) santa.viewModel.story.current = null;
  const view = render(
    <SantaTab
      santa={santa.viewModel}
      quiz={createFakeQuizViewModel().viewModel}
      stars={stars}
      canvasDeps={canvas.deps}
    />,
  );
  return { canvas, santa, ...view };
};

describe('SantaTab', () => {
  it('shows the title, the caption, the story buttons and the quiz', () => {
    const { getByRole, getByText } = setup();
    expect(getByRole('heading', { name: /Santa's Sleigh/ })).toBeTruthy();
    expect(getByText('santa caption')).toBeTruthy();
    expect(getByText(/Story 3/)).toBeTruthy();
    expect(getByRole('heading', { name: /Santa's Star Quiz/ })).toBeTruthy();
  });

  it('moves the sleigh and draws the scene on every frame', () => {
    const { canvas, santa } = setup();
    canvas.frames[0](16);
    expect(santa.tick).toHaveBeenCalledTimes(1);
    expect(callsNamed(canvas.fake, 'fillText').map((c) => c.args[0])).toContain('🛷🎅');
  });

  it('draws nothing while there is no story state', () => {
    const { canvas, santa } = setup(false);
    canvas.frames[0](16);
    expect(santa.tick).toHaveBeenCalledTimes(1);
    expect(callsNamed(canvas.fake, 'fillText')).toHaveLength(0);
  });
});

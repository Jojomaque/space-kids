import { describe, expect, it } from 'bun:test';
import { fireEvent, render } from '@testing-library/react';
import { FEEDBACK_CORRECT, FEEDBACK_WRONG } from '../../model';
import { createFakeCanvasDeps } from '../../test-utils';
import { App } from './App';

const setup = () => {
  const canvas = createFakeCanvasDeps();
  return { canvas, ...render(<App canvasDeps={canvas.deps} />) };
};

describe('App', () => {
  it('shows the space tab', () => {
    const { getByRole } = setup();
    expect(getByRole('heading', { name: /Storybook Explorer/ })).toBeTruthy();
  });

  it('changes the caption when a season is picked', () => {
    const { getByText, getByRole } = setup();
    fireEvent.click(getByRole('button', { name: /Summer/ }));
    expect(getByText(/Summer in the North/)).toBeTruthy();
  });

  it('cheers a correct quiz answer', () => {
    const { getByText } = setup();
    fireEvent.click(getByText(/Sleepy Owl/));
    expect(getByText(FEEDBACK_CORRECT)).toBeTruthy();
  });

  it('encourages another try after a wrong answer', () => {
    const { getByText } = setup();
    fireEvent.click(getByText(/Morning Bird/));
    expect(getByText(FEEDBACK_WRONG)).toBeTruthy();
  });

  it('turns the sound off and on', () => {
    const { getByText } = setup();
    fireEvent.click(getByText(/Sound: ON/));
    expect(getByText(/Sound: OFF/)).toBeTruthy();
    fireEvent.click(getByText(/Sound: OFF/));
    expect(getByText(/Sound: ON/)).toBeTruthy();
  });
});

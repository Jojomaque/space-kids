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
  it('opens on the space tab', () => {
    const { getByRole, queryByRole } = setup();
    expect(getByRole('heading', { name: /Storybook Explorer/ })).toBeTruthy();
    expect(queryByRole('heading', { name: /Santa's Sleigh/ })).toBeNull();
  });

  it('switches between the two tabs', () => {
    const { getByRole, queryByRole } = setup();
    fireEvent.click(getByRole('button', { name: /Santa/ }));
    expect(getByRole('heading', { name: /Santa's Sleigh/ })).toBeTruthy();
    expect(queryByRole('heading', { name: /Storybook Explorer/ })).toBeNull();
    fireEvent.click(getByRole('button', { name: /Space Explorer/ }));
    expect(getByRole('heading', { name: /Storybook Explorer/ })).toBeTruthy();
  });

  it('changes the caption when a season is picked', () => {
    const { getByText, getByRole } = setup();
    fireEvent.click(getByRole('button', { name: /Summer/ }));
    expect(getByText(/Summer in the North/)).toBeTruthy();
  });

  it('keeps quiz answers when switching tabs', () => {
    const { getByText, getByRole } = setup();
    fireEvent.click(getByText(/Sleepy Owl/));
    expect(getByText(FEEDBACK_CORRECT)).toBeTruthy();
    fireEvent.click(getByRole('button', { name: /Santa/ }));
    fireEvent.click(getByRole('button', { name: /Space Explorer/ }));
    expect(getByText(FEEDBACK_CORRECT)).toBeTruthy();
  });

  it('tells the child when an answer is wrong', () => {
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

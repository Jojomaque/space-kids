import { describe, expect, it } from 'bun:test';
import { fireEvent, render } from '@testing-library/react';
import { createFakeSound, createFakeSpaceViewModel } from '../../test-utils';
import { SpaceControls } from './SpaceControls';

const setup = (overrides = {}, soundEnabled = true) => {
  const space = createFakeSpaceViewModel(overrides);
  const sound = createFakeSound(soundEnabled);
  const view = render(<SpaceControls space={space.viewModel} sound={sound.sound} />);
  return { ...space, ...sound, ...view };
};

describe('SpaceControls', () => {
  it('sets the speed', () => {
    const t = setup();
    fireEvent.click(t.getByText(/Super Slow/));
    fireEvent.click(t.getByText(/Play/));
    fireEvent.click(t.getByText(/Pause/));
    expect(t.setSpeed.mock.calls).toEqual([['slow'], ['normal'], ['pause']]);
  });

  it('rings the button for the current speed only', () => {
    const t = setup({ speedMode: 'pause' });
    expect(t.getByText(/Pause/).className).toContain('outline-white');
    expect(t.getByText(/Super Slow/).className).not.toContain('outline-white');
  });

  it('changes the view', () => {
    const t = setup();
    fireEvent.click(t.getByText(/Zoom In on Earth/));
    fireEvent.click(t.getByText(/Earth & Moon/));
    fireEvent.click(t.getByText(/Solar System/));
    expect(t.setView.mock.calls).toEqual([['closeup'], ['orbit'], ['solar']]);
  });

  it('steps forward and lines up the eclipse', () => {
    const t = setup();
    fireEvent.click(t.getByText(/Push 1 Step/));
    fireEvent.click(t.getByText(/Line Up Eclipse/));
    expect(t.stepForward).toHaveBeenCalledTimes(1);
    expect(t.triggerEclipse).toHaveBeenCalledTimes(1);
  });

  it('shows the sound state and toggles it', () => {
    const on = setup();
    expect(on.getByText(/Sound: ON/)).toBeTruthy();
    fireEvent.click(on.getByText(/Sound: ON/));
    expect(on.toggleSound).toHaveBeenCalledTimes(1);
    on.unmount();
    expect(setup({}, false).getByText(/Sound: OFF/)).toBeTruthy();
  });
});

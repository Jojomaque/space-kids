import { describe, expect, it, mock } from 'bun:test';
import { act, renderHook } from '@testing-library/react';
import { SANTA_INITIAL_CAPTION, STAGE_CAPTIONS } from '../../model';
import type { Sound } from '../sound';
import { useSantaStory } from './use-santa-story';

const makeSound = () => {
  const play = mock((_frequency: number, _duration?: number) => {});
  const sound: Sound = { soundEnabled: true, toggleSound: () => {}, play };
  return { sound, play };
};

describe('useSantaStory', () => {
  it('starts at story 1 with the intro caption', () => {
    const { result } = renderHook(() => useSantaStory(makeSound().sound));
    expect(result.current.caption).toBe(SANTA_INITIAL_CAPTION);
    expect(result.current.story.current?.stage).toBe(1);
  });

  it('starts the delivery story with a present and a high chime', () => {
    const { sound, play } = makeSound();
    const { result } = renderHook(() => useSantaStory(sound));
    act(() => result.current.startStage(3));
    expect(result.current.caption).toBe(STAGE_CAPTIONS[3]);
    expect(result.current.story.current?.dropPresent).toBe(true);
    expect(play).toHaveBeenCalledWith(659, 0.25);
  });

  it('uses the lower chime for the other stories', () => {
    const { sound, play } = makeSound();
    const { result } = renderHook(() => useSantaStory(sound));
    act(() => result.current.startStage(2));
    expect(play).toHaveBeenCalledWith(523, 0.25);
  });

  it('moves the sleigh on each tick', () => {
    const { result } = renderHook(() => useSantaStory(makeSound().sound));
    act(() => result.current.tick());
    expect(result.current.story.current?.progress).toBeCloseTo(0.0035);
  });
});

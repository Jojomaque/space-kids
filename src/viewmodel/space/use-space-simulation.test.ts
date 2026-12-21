import { describe, expect, it, mock } from 'bun:test';
import { act, renderHook } from '@testing-library/react';
import {
  ECLIPSE_CAPTION,
  PAUSE_CAPTION,
  SEASON_CAPTIONS,
  SPACE_INITIAL_CAPTION,
  VIEW_CAPTIONS,
} from '../../model';
import type { Sound } from '../sound';
import { useSpaceSimulation } from './use-space-simulation';

const makeSound = () => {
  const play = mock((_frequency: number, _duration?: number) => {});
  const sound: Sound = { soundEnabled: true, toggleSound: () => {}, play };
  return { sound, play };
};

describe('useSpaceSimulation', () => {
  it('starts slow, in the Earth and Moon view', () => {
    const { result } = renderHook(() => useSpaceSimulation(makeSound().sound));
    expect(result.current.speedMode).toBe('slow');
    expect(result.current.viewMode).toBe('orbit');
    expect(result.current.caption).toBe(SPACE_INITIAL_CAPTION);
    expect(result.current.simulation.current?.speedMode).toBe('slow');
  });

  it('pauses with its caption and a low chime', () => {
    const { sound, play } = makeSound();
    const { result } = renderHook(() => useSpaceSimulation(sound));
    act(() => result.current.setSpeed('pause'));
    expect(result.current.speedMode).toBe('pause');
    expect(result.current.caption).toBe(PAUSE_CAPTION);
    expect(result.current.simulation.current?.speedMode).toBe('pause');
    expect(play).toHaveBeenCalledWith(392);
  });

  it('plays with a higher chime', () => {
    const { sound, play } = makeSound();
    const { result } = renderHook(() => useSpaceSimulation(sound));
    act(() => result.current.setSpeed('normal'));
    expect(play).toHaveBeenCalledWith(523);
  });

  it('changes the view and its caption', () => {
    const { sound, play } = makeSound();
    const { result } = renderHook(() => useSpaceSimulation(sound));
    act(() => result.current.setView('solar'));
    expect(result.current.viewMode).toBe('solar');
    expect(result.current.caption).toBe(VIEW_CAPTIONS.solar);
    expect(result.current.simulation.current?.viewMode).toBe('solar');
    expect(play).toHaveBeenCalledWith(493);
  });

  it('steps forward and pauses', () => {
    const { sound, play } = makeSound();
    const { result } = renderHook(() => useSpaceSimulation(sound));
    act(() => result.current.stepForward());
    expect(result.current.speedMode).toBe('pause');
    expect(result.current.simulation.current?.earthOrbitAngle).toBeCloseTo(0.08);
    expect(play).toHaveBeenCalledWith(587);
  });

  it('lines up the eclipse', () => {
    const { sound, play } = makeSound();
    const { result } = renderHook(() => useSpaceSimulation(sound));
    act(() => result.current.setView('solar'));
    act(() => result.current.triggerEclipse());
    expect(result.current.viewMode).toBe('orbit');
    expect(result.current.speedMode).toBe('pause');
    expect(result.current.caption).toBe(ECLIPSE_CAPTION);
    expect(play).toHaveBeenCalledWith(261, 0.35);
  });

  it('jumps to a season', () => {
    const { sound } = makeSound();
    const { result } = renderHook(() => useSpaceSimulation(sound));
    act(() => result.current.jumpSeason('summer'));
    expect(result.current.caption).toBe(SEASON_CAPTIONS.summer);
    expect(result.current.simulation.current?.earthOrbitAngle).toBeCloseTo(Math.PI);
  });

  it('moves the simulation on each tick without re-rendering', () => {
    const { result } = renderHook(() => useSpaceSimulation(makeSound().sound));
    act(() => result.current.tick());
    expect(result.current.simulation.current?.earthOrbitAngle).toBeCloseTo(0.0022);
  });
});

import { describe, expect, it, mock } from 'bun:test';
import { act, renderHook } from '@testing-library/react';
import { useSound } from './use-sound';

const makeContext = () => {
  const frequencies: number[] = [];
  const context = {
    state: 'running',
    currentTime: 0,
    destination: {},
    resume: () => Promise.resolve(),
    createOscillator: () => ({
      frequency: {
        set value(v: number) {
          frequencies.push(v);
        },
      },
      connect: () => {},
      start: () => {},
      stop: () => {},
    }),
    createGain: () => ({
      gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} },
      connect: () => {},
    }),
  };
  return { context: context as unknown as AudioContext, frequencies };
};

describe('useSound', () => {
  it('starts with sound on', () => {
    const { result } = renderHook(() => useSound({ createAudioContext: () => null }));
    expect(result.current.soundEnabled).toBe(true);
  });

  it('plays a chime through one lazily created context', () => {
    const { context, frequencies } = makeContext();
    const create = mock(() => context);
    const { result } = renderHook(() => useSound({ createAudioContext: create }));
    expect(create).not.toHaveBeenCalled();
    act(() => result.current.play(440));
    act(() => result.current.play(523));
    expect(create).toHaveBeenCalledTimes(1);
    expect(frequencies).toEqual([440, 523]);
  });

  it('does not throw when the browser has no audio', () => {
    const { result } = renderHook(() => useSound({ createAudioContext: () => null }));
    expect(() => act(() => result.current.play(440))).not.toThrow();
  });

  it('is silent while sound is off and chimes when it is turned back on', () => {
    const { context, frequencies } = makeContext();
    const { result } = renderHook(() => useSound({ createAudioContext: () => context }));
    act(() => result.current.toggleSound());
    expect(result.current.soundEnabled).toBe(false);
    act(() => result.current.play(440));
    expect(frequencies).toEqual([]);
    act(() => result.current.toggleSound());
    expect(result.current.soundEnabled).toBe(true);
    expect(frequencies).toEqual([523]);
  });
});

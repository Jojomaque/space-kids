import { describe, expect, it, mock } from 'bun:test';
import { playChime } from './play-chime';

const makeContext = (state: string) => {
  const oscillator = {
    frequency: { value: 0 },
    connect: mock(() => {}),
    start: mock(() => {}),
    stop: mock((_t: number) => {}),
  };
  const gain = {
    gain: {
      setValueAtTime: mock((_v: number, _t: number) => {}),
      exponentialRampToValueAtTime: mock((_v: number, _t: number) => {}),
    },
    connect: mock(() => {}),
  };
  const resume = mock(() => Promise.resolve());
  const context = {
    state,
    currentTime: 10,
    destination: {},
    resume,
    createOscillator: () => oscillator,
    createGain: () => gain,
  };
  return { context: context as unknown as AudioContext, oscillator, gain, resume };
};

describe('playChime', () => {
  it('plays the frequency for the default duration', () => {
    const { context, oscillator, gain } = makeContext('running');
    playChime(context, 440);
    expect(oscillator.frequency.value).toBe(440);
    expect(oscillator.start).toHaveBeenCalled();
    expect(oscillator.stop).toHaveBeenCalledWith(10.16);
    expect(gain.gain.exponentialRampToValueAtTime).toHaveBeenCalledWith(0.001, 10.16);
  });

  it('uses the duration it is given', () => {
    const { context, oscillator } = makeContext('running');
    playChime(context, 440, 0.5);
    expect(oscillator.stop).toHaveBeenCalledWith(10.5);
  });

  it('resumes a suspended context', () => {
    const { context, resume } = makeContext('suspended');
    playChime(context, 440);
    expect(resume).toHaveBeenCalled();
  });

  it('leaves a running context alone', () => {
    const { context, resume } = makeContext('running');
    playChime(context, 440);
    expect(resume).not.toHaveBeenCalled();
  });
});

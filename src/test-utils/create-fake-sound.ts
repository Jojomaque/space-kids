import { mock } from 'bun:test';
import type { Sound } from '../viewmodel';

export const createFakeSound = (soundEnabled = true) => {
  const play = mock((_frequency: number, _duration?: number) => {});
  const toggleSound = mock(() => {});
  const sound: Sound = { soundEnabled, toggleSound, play };
  return { sound, play, toggleSound };
};

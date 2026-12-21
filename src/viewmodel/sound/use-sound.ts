import { useCallback, useRef, useState } from 'react';
import { CHIME } from './constants';
import { createAudioContext as defaultCreateAudioContext } from './create-audio-context';
import { playChime } from './play-chime';
import type { Sound, SoundDeps } from './types';

export const useSound = (deps: SoundDeps = {}): Sound => {
  const { createAudioContext = defaultCreateAudioContext } = deps;
  const [soundEnabled, setSoundEnabled] = useState(true);
  const enabled = useRef(true);
  const context = useRef<AudioContext | null>(null);

  const play = useCallback(
    (frequency: number, duration?: number) => {
      if (!enabled.current) return;
      context.current ??= createAudioContext();
      if (context.current) playChime(context.current, frequency, duration);
    },
    [createAudioContext],
  );

  const toggleSound = useCallback(() => {
    enabled.current = !enabled.current;
    setSoundEnabled(enabled.current);
    play(CHIME.c5, 0.2);
  }, [play]);

  return { soundEnabled, toggleSound, play };
};

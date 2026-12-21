import { DEFAULT_CHIME_SECONDS } from './constants';

export const playChime = (
  context: AudioContext,
  frequency: number,
  duration: number = DEFAULT_CHIME_SECONDS,
): void => {
  if (context.state === 'suspended') void context.resume();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.12, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration);
};

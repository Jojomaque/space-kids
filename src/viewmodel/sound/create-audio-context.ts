export const createAudioContext = (): AudioContext | null =>
  typeof AudioContext === 'undefined' ? null : new AudioContext();

export type SoundDeps = { createAudioContext?: () => AudioContext | null };

export type Sound = {
  soundEnabled: boolean;
  toggleSound: () => void;
  play: (frequency: number, duration?: number) => void;
};

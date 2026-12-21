import { useRef, useState } from 'react';
import {
  SANTA_INITIAL_CAPTION,
  STAGE_CAPTIONS,
  createSantaState,
  startSantaStage,
  tickSanta,
  type SantaStage,
  type SantaState,
} from '../../model';
import { CHIME, type Sound } from '../sound';
import type { SantaViewModel } from './types';

export const useSantaStory = (sound: Sound): SantaViewModel => {
  const story = useRef<SantaState | null>(null);
  story.current ??= createSantaState();
  const [caption, setCaption] = useState(SANTA_INITIAL_CAPTION);

  const startStage = (stage: SantaStage) => {
    if (story.current) startSantaStage(story.current, stage);
    setCaption(STAGE_CAPTIONS[stage]);
    sound.play(stage === 3 ? CHIME.e5 : CHIME.c5, 0.25);
  };

  const tick = () => {
    if (story.current) tickSanta(story.current);
  };

  return { story, caption, startStage, tick };
};

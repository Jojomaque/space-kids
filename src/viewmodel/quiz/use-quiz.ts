import { useState } from 'react';
import { answerQuestion, type QuizQuestion, type QuizState } from '../../model';
import { CHIME, type Sound } from '../sound';
import type { QuizViewModel } from './types';

export const useQuiz = (sound: Sound): QuizViewModel => {
  const [state, setState] = useState<QuizState>({});

  const answer = (question: QuizQuestion, optionIndex: number) => {
    setState((current) => answerQuestion(current, question, optionIndex));
    sound.play(question.options[optionIndex].correct ? CHIME.e5 : CHIME.d4);
  };

  return { state, answer };
};

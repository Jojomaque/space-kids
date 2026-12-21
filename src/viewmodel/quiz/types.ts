import type { QuizQuestion, QuizState } from '../../model';

export type QuizViewModel = {
  state: QuizState;
  answer: (question: QuizQuestion, optionIndex: number) => void;
};

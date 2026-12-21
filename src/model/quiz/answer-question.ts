import type { QuizQuestion, QuizState } from './types';

export const answerQuestion = (
  state: QuizState,
  question: QuizQuestion,
  optionIndex: number,
): QuizState => {
  const correct = question.options[optionIndex].correct;
  const previous = state[question.id]?.results ?? {};
  return {
    ...state,
    [question.id]: { lastCorrect: correct, results: { ...previous, [optionIndex]: correct } },
  };
};

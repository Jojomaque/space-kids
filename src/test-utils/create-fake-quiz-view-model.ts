import { mock } from 'bun:test';
import type { QuizState } from '../model';
import type { QuizViewModel } from '../viewmodel';

export const createFakeQuizViewModel = (state: QuizState = {}) => {
  const answer = mock((_question: Parameters<QuizViewModel['answer']>[0], _index: number) => {});
  const viewModel: QuizViewModel = { state, answer };
  return { viewModel, answer };
};

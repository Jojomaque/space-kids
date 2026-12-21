import { describe, expect, it } from 'bun:test';
import { fireEvent, render } from '@testing-library/react';
import { SPACE_QUESTIONS } from '../../model';
import { createFakeQuizViewModel } from '../../test-utils';
import { QuizSection } from './QuizSection';

describe('QuizSection', () => {
  it('shows the title and one card per question', () => {
    const { viewModel } = createFakeQuizViewModel();
    const { getByRole, getByText } = render(
      <QuizSection title="Quiz time" questions={SPACE_QUESTIONS} quiz={viewModel} />,
    );
    expect(getByRole('heading', { name: 'Quiz time' })).toBeTruthy();
    SPACE_QUESTIONS.forEach((question) => expect(getByText(question.prompt)).toBeTruthy());
  });

  it('sends the question and option to the quiz when one is picked', () => {
    const { viewModel, answer } = createFakeQuizViewModel();
    const { getByText } = render(
      <QuizSection title="Quiz time" questions={SPACE_QUESTIONS} quiz={viewModel} />,
    );
    fireEvent.click(getByText(SPACE_QUESTIONS[1].options[0].label));
    expect(answer).toHaveBeenCalledWith(SPACE_QUESTIONS[1], 0);
  });

  it('shows the stored answer state on the matching card', () => {
    const { viewModel } = createFakeQuizViewModel({
      1: { lastCorrect: true, results: { 1: true } },
    });
    const { getByText } = render(
      <QuizSection title="Quiz time" questions={SPACE_QUESTIONS} quiz={viewModel} />,
    );
    expect(getByText(SPACE_QUESTIONS[0].options[1].label).className).toContain('border-[#4ade80]');
  });
});

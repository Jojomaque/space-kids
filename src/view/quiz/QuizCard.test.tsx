import { describe, expect, it, mock } from 'bun:test';
import { fireEvent, render } from '@testing-library/react';
import { FEEDBACK_CORRECT, FEEDBACK_WRONG, SPACE_QUESTIONS } from '../../model';
import { QuizCard } from './QuizCard';

const question = SPACE_QUESTIONS[0];

describe('QuizCard', () => {
  it('shows the prompt and every option, with no feedback yet', () => {
    const { getByText, queryByText } = render(
      <QuizCard question={question} state={undefined} onAnswer={() => {}} />,
    );
    expect(getByText(question.prompt)).toBeTruthy();
    question.options.forEach((option) => expect(getByText(option.label)).toBeTruthy());
    expect(queryByText(FEEDBACK_CORRECT)).toBeNull();
    expect(queryByText(FEEDBACK_WRONG)).toBeNull();
  });

  it('reports the index of the option that was picked', () => {
    const onAnswer = mock((_index: number) => {});
    const { getByText } = render(
      <QuizCard question={question} state={undefined} onAnswer={onAnswer} />,
    );
    fireEvent.click(getByText(question.options[1].label));
    expect(onAnswer).toHaveBeenCalledWith(1);
  });

  it('cheers a correct answer and colours the picked option', () => {
    const { getByText } = render(
      <QuizCard
        question={question}
        state={{ lastCorrect: true, results: { 1: true } }}
        onAnswer={() => {}}
      />,
    );
    expect(getByText(FEEDBACK_CORRECT)).toBeTruthy();
    expect(getByText(question.options[1].label).className).toContain('border-[#4ade80]');
  });

  it('encourages another try after a wrong answer', () => {
    const { getByText } = render(
      <QuizCard
        question={question}
        state={{ lastCorrect: false, results: { 0: false } }}
        onAnswer={() => {}}
      />,
    );
    expect(getByText(FEEDBACK_WRONG)).toBeTruthy();
    expect(getByText(question.options[0].label).className).toContain('border-[#fbbf24]');
  });
});

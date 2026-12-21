import { describe, expect, it } from 'bun:test';
import { answerQuestion } from './answer-question';
import type { QuizQuestion } from './types';

const question: QuizQuestion = {
  id: 1,
  prompt: 'Which?',
  options: [
    { label: 'A', correct: false },
    { label: 'B', correct: true },
  ],
};

describe('answerQuestion', () => {
  it('records a correct answer', () => {
    const next = answerQuestion({}, question, 1);
    expect(next[1]).toEqual({ lastCorrect: true, results: { 1: true } });
  });

  it('records a wrong answer and keeps earlier tries', () => {
    const first = answerQuestion({}, question, 0);
    const second = answerQuestion(first, question, 1);
    expect(first[1].lastCorrect).toBe(false);
    expect(second[1]).toEqual({ lastCorrect: true, results: { 0: false, 1: true } });
  });

  it('does not change the state it was given', () => {
    const state = {};
    answerQuestion(state, question, 0);
    expect(state).toEqual({});
  });

  it('leaves other questions alone', () => {
    const other = { 2: { lastCorrect: true, results: { 0: true } } };
    expect(answerQuestion(other, question, 0)[2]).toBe(other[2]);
  });
});

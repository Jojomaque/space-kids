import { describe, expect, it } from 'bun:test';
import { SANTA_QUESTIONS, SPACE_QUESTIONS } from './constants';
import { QuizQuestionSchema } from './types';

const option = (correct: boolean) => ({ label: 'x', correct });

describe('QuizQuestionSchema', () => {
  it('accepts every shipped question', () => {
    [...SPACE_QUESTIONS, ...SANTA_QUESTIONS].forEach((question) => {
      expect(QuizQuestionSchema.safeParse(question).success).toBe(true);
    });
  });

  it('requires at least two options', () => {
    expect(
      QuizQuestionSchema.safeParse({ id: 1, prompt: 'p', options: [option(true)] }).success,
    ).toBe(false);
  });

  it('requires exactly one correct option', () => {
    expect(
      QuizQuestionSchema.safeParse({ id: 1, prompt: 'p', options: [option(false), option(false)] })
        .success,
    ).toBe(false);
    expect(
      QuizQuestionSchema.safeParse({ id: 1, prompt: 'p', options: [option(true), option(true)] })
        .success,
    ).toBe(false);
  });
});

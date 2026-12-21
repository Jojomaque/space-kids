import { describe, expect, it, mock } from 'bun:test';
import { act, renderHook } from '@testing-library/react';
import { SPACE_QUESTIONS } from '../../model';
import type { Sound } from '../sound';
import { useQuiz } from './use-quiz';

const makeSound = () => {
  const play = mock((_frequency: number, _duration?: number) => {});
  const sound: Sound = { soundEnabled: true, toggleSound: () => {}, play };
  return { sound, play };
};

describe('useQuiz', () => {
  it('starts with no answers', () => {
    const { result } = renderHook(() => useQuiz(makeSound().sound));
    expect(result.current.state).toEqual({});
  });

  it('records a correct answer with a happy chime', () => {
    const { sound, play } = makeSound();
    const { result } = renderHook(() => useQuiz(sound));
    const question = SPACE_QUESTIONS[0];
    act(() => result.current.answer(question, 1));
    expect(result.current.state[question.id].lastCorrect).toBe(true);
    expect(play).toHaveBeenCalledWith(659);
  });

  it('records a wrong answer with a low chime', () => {
    const { sound, play } = makeSound();
    const { result } = renderHook(() => useQuiz(sound));
    const question = SPACE_QUESTIONS[0];
    act(() => result.current.answer(question, 0));
    expect(result.current.state[question.id].lastCorrect).toBe(false);
    expect(play).toHaveBeenCalledWith(293);
  });
});

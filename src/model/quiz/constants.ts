import { QuizQuestionSchema } from './types';

export const FEEDBACK_CORRECT = '🎉 Yay! You got it right!';
export const FEEDBACK_WRONG = '🤔 Almost! Try the other button!';

export const SPACE_QUESTIONS = QuizQuestionSchema.array().parse([
  {
    id: 1,
    prompt: '1. Which helper lives on the dark bedtime side?',
    options: [
      { label: '🐦 Morning Bird', correct: false },
      { label: '🦉 Sleepy Owl', correct: true },
    ],
  },
  {
    id: 2,
    prompt: '2. Who pulls the ocean into high tide waves?',
    options: [
      { label: '🌙 The Moon', correct: true },
      { label: '🏠 The Beach House', correct: false },
    ],
  },
  {
    id: 3,
    prompt: '3. Why do we get Summer and Winter?',
    options: [
      { label: '🥢 Earth leans on its tilted stick', correct: true },
      { label: '🎈 The Sun turns off', correct: false },
    ],
  },
]);

export const SANTA_QUESTIONS = QuizQuestionSchema.array().parse([
  {
    id: 4,
    prompt: "1. Which star sits right above Earth's North Pole?",
    options: [
      { label: '⭐ Polaris (The North Star)', correct: true },
      { label: '🪐 Saturn', correct: false },
    ],
  },
  {
    id: 5,
    prompt: "2. Why doesn't the North Star move around like other stars?",
    options: [
      { label: "🥢 Earth's tilted stick points right at it!", correct: true },
      { label: '❄️ It is glued to a cloud', correct: false },
    ],
  },
]);

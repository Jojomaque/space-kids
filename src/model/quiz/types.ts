import { z } from 'zod';

export const QuizOptionSchema = z.object({ label: z.string(), correct: z.boolean() });
export type QuizOption = z.infer<typeof QuizOptionSchema>;

export const QuizQuestionSchema = z
  .object({
    id: z.number(),
    prompt: z.string(),
    options: z.array(QuizOptionSchema).min(2),
  })
  .refine((question) => question.options.filter((option) => option.correct).length === 1, {
    message: 'A question needs exactly one correct option',
  });
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

export const QuestionStateSchema = z.object({
  lastCorrect: z.boolean(),
  results: z.record(z.string(), z.boolean()),
});
export type QuestionState = z.infer<typeof QuestionStateSchema>;

export type QuizState = Readonly<Record<number, QuestionState>>;

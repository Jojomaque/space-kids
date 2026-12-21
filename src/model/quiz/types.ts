export type QuizOption = { label: string; correct: boolean };

export type QuizQuestion = { id: number; prompt: string; options: QuizOption[] };

export type QuestionState = { lastCorrect: boolean; results: Record<number, boolean> };

export type QuizState = Readonly<Record<number, QuestionState>>;

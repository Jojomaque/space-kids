import type { QuizQuestion } from '../../model';
import type { QuizViewModel } from '../../viewmodel';
import { QuizCard } from './QuizCard';

type QuizSectionProps = {
  title: string;
  questions: readonly QuizQuestion[];
  quiz: QuizViewModel;
};

export const QuizSection = ({ title, questions, quiz }: QuizSectionProps) => (
  <section className="mt-2 w-full rounded-3xl border-2 border-white/20 bg-white/9 p-4">
    <h2 className="mb-2.5 text-center text-2xl font-bold text-[#ffdf5d]">{title}</h2>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
      {questions.map((question) => (
        <QuizCard
          key={question.id}
          question={question}
          state={quiz.state[question.id]}
          onAnswer={(optionIndex) => quiz.answer(question, optionIndex)}
        />
      ))}
    </div>
  </section>
);

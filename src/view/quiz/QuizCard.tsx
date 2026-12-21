import {
  FEEDBACK_CORRECT,
  FEEDBACK_WRONG,
  type QuestionState,
  type QuizQuestion,
} from '../../model';
import { OptionButton } from './OptionButton';

type QuizCardProps = {
  question: QuizQuestion;
  state: QuestionState | undefined;
  onAnswer: (optionIndex: number) => void;
};

export const QuizCard = ({ question, state, onAnswer }: QuizCardProps) => (
  <div className="flex flex-col gap-2 rounded-2xl border-2 border-slate-700 bg-slate-900/80 p-3">
    <div>{question.prompt}</div>
    {question.options.map((option, index) => {
      const result = state?.results[index];
      const status = result === undefined ? 'idle' : result ? 'correct' : 'wrong';
      return (
        <OptionButton
          key={option.label}
          label={option.label}
          status={status}
          onClick={() => onAnswer(index)}
        />
      );
    })}
    <div
      aria-live="polite"
      className={`min-h-[22px] font-bold ${state?.lastCorrect === false ? 'text-[#fbbf24]' : 'text-[#4ade80]'}`}
    >
      {state === undefined ? '' : state.lastCorrect ? FEEDBACK_CORRECT : FEEDBACK_WRONG}
    </div>
  </div>
);

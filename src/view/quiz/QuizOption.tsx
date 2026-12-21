import type { OptionStatus } from './types';

type QuizOptionProps = { label: string; status: OptionStatus; onClick: () => void };

const BORDER: Record<OptionStatus, string> = {
  idle: 'border-slate-600',
  correct: 'border-[#4ade80]',
  wrong: 'border-[#fbbf24]',
};

export const QuizOption = ({ label, status, onClick }: QuizOptionProps) => (
  <button
    type="button"
    onClick={onClick}
    className={`cursor-pointer rounded-xl border-2 bg-slate-800 p-[9px] text-left font-bold text-white ${BORDER[status]}`}
  >
    {label}
  </button>
);

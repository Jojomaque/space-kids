import { OPTION_BORDERS } from './constants';
import type { OptionStatus } from './types';

type OptionButtonProps = { label: string; status: OptionStatus; onClick: () => void };

export const OptionButton = ({ label, status, onClick }: OptionButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    className={`cursor-pointer rounded-xl border-2 bg-slate-800 p-[9px] text-left text-[13.333px] font-bold text-white ${OPTION_BORDERS[status]}`}
  >
    {label}
  </button>
);

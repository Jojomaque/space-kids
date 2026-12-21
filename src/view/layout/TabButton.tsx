import type { ReactNode } from 'react';

type TabButtonProps = { active: boolean; onClick: () => void; children: ReactNode };

export const TabButton = ({ active, onClick, children }: TabButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`cursor-pointer rounded-full px-5 py-2.5 text-[1.05rem] font-bold ${active ? 'bg-[#ffdf5d] text-[#1e1b4b] shadow-[0_3px_10px_rgba(255,223,93,0.4)]' : 'bg-transparent text-slate-300'}`}
  >
    {children}
  </button>
);

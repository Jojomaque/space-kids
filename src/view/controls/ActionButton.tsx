import type { ReactNode } from 'react';
import { BUTTON_VARIANTS } from './constants';
import type { ButtonVariant } from './types';

type ActionButtonProps = {
  variant: ButtonVariant;
  onClick: () => void;
  active?: boolean;
  children: ReactNode;
};

export const ActionButton = ({ variant, onClick, active = false, children }: ActionButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    className={`cursor-pointer rounded-full px-[15px] py-2.5 text-[0.95rem] font-bold ${BUTTON_VARIANTS[variant]} ${active ? 'outline-3 outline-white' : ''}`}
  >
    {children}
  </button>
);

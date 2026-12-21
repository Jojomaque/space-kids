import type { OptionStatus } from './types';

export const OPTION_BORDERS: Record<OptionStatus, string> = {
  idle: 'border-slate-600',
  correct: 'border-[#4ade80]',
  wrong: 'border-[#fbbf24]',
};

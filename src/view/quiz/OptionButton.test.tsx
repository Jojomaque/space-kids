import { describe, expect, it, mock } from 'bun:test';
import { fireEvent, render } from '@testing-library/react';
import { OptionButton } from './OptionButton';

describe('OptionButton', () => {
  it('shows its label and reports clicks', () => {
    const onClick = mock(() => {});
    const { getByRole } = render(<OptionButton label="Owl" status="idle" onClick={onClick} />);
    fireEvent.click(getByRole('button', { name: 'Owl' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['idle', 'border-slate-600'],
    ['correct', 'border-[#4ade80]'],
    ['wrong', 'border-[#fbbf24]'],
  ] as const)('shows the %s border', (status, border) => {
    const { getByRole } = render(<OptionButton label="Owl" status={status} onClick={() => {}} />);
    expect(getByRole('button').className).toContain(border);
  });
});

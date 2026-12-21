import { describe, expect, it, mock } from 'bun:test';
import { fireEvent, render } from '@testing-library/react';
import { ActionButton } from './ActionButton';

describe('ActionButton', () => {
  it('shows its label and reports clicks', () => {
    const onClick = mock(() => {});
    const { getByRole } = render(
      <ActionButton variant="play" onClick={onClick}>
        Go
      </ActionButton>,
    );
    fireEvent.click(getByRole('button', { name: 'Go' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('uses the colours of its variant', () => {
    const { getByRole } = render(
      <ActionButton variant="eclipse" onClick={() => {}}>
        Go
      </ActionButton>,
    );
    expect(getByRole('button').className).toContain('bg-[#fb7185]');
  });

  it('draws a ring only while active', () => {
    const { getByRole, rerender } = render(
      <ActionButton variant="play" onClick={() => {}}>
        Go
      </ActionButton>,
    );
    expect(getByRole('button').className).not.toContain('outline-white');
    rerender(
      <ActionButton variant="play" onClick={() => {}} active>
        Go
      </ActionButton>,
    );
    expect(getByRole('button').className).toContain('outline-white');
  });
});

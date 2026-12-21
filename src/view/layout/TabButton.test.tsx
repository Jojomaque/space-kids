import { describe, expect, it, mock } from 'bun:test';
import { fireEvent, render } from '@testing-library/react';
import { TabButton } from './TabButton';

describe('TabButton', () => {
  it('reports clicks', () => {
    const onClick = mock(() => {});
    const { getByRole } = render(
      <TabButton active={false} onClick={onClick}>
        Tab
      </TabButton>,
    );
    fireEvent.click(getByRole('button', { name: 'Tab' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('tells assistive technology which tab is active', () => {
    const { getByRole, rerender } = render(
      <TabButton active={false} onClick={() => {}}>
        Tab
      </TabButton>,
    );
    expect(getByRole('button').getAttribute('aria-pressed')).toBe('false');
    rerender(
      <TabButton active onClick={() => {}}>
        Tab
      </TabButton>,
    );
    expect(getByRole('button').getAttribute('aria-pressed')).toBe('true');
  });
});

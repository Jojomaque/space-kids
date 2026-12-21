import { describe, expect, it, mock } from 'bun:test';
import { fireEvent, render } from '@testing-library/react';
import { TabBar } from './TabBar';

describe('TabBar', () => {
  it('marks the active tab', () => {
    const { getByRole } = render(<TabBar active="santa" onSelect={() => {}} />);
    expect(getByRole('button', { name: /Space Explorer/ }).getAttribute('aria-pressed')).toBe(
      'false',
    );
    expect(getByRole('button', { name: /Santa/ }).getAttribute('aria-pressed')).toBe('true');
  });

  it('reports the tab that was picked', () => {
    const onSelect = mock((_tab: string) => {});
    const { getByRole } = render(<TabBar active="space" onSelect={onSelect} />);
    fireEvent.click(getByRole('button', { name: /Santa/ }));
    fireEvent.click(getByRole('button', { name: /Space Explorer/ }));
    expect(onSelect.mock.calls).toEqual([['santa'], ['space']]);
  });
});

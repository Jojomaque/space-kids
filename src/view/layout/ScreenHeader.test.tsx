import { describe, expect, it } from 'bun:test';
import { render } from '@testing-library/react';
import { ScreenHeader } from './ScreenHeader';

describe('ScreenHeader', () => {
  it('shows the title as a heading and the caption below it', () => {
    const { getByRole, getByText } = render(
      <ScreenHeader title="Big title" caption="Small caption" />,
    );
    expect(getByRole('heading', { name: 'Big title' })).toBeTruthy();
    expect(getByText('Small caption')).toBeTruthy();
  });
});

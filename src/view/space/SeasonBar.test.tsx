import { describe, expect, it, mock } from 'bun:test';
import { fireEvent, render } from '@testing-library/react';
import { SeasonBar } from './SeasonBar';

describe('SeasonBar', () => {
  it('jumps to each season', () => {
    const onJump = mock((_season: string) => {});
    const { getByText } = render(<SeasonBar onJump={onJump} />);
    fireEvent.click(getByText(/Spring/));
    fireEvent.click(getByText(/Summer/));
    fireEvent.click(getByText(/Autumn/));
    fireEvent.click(getByText(/Winter/));
    expect(onJump.mock.calls).toEqual([['spring'], ['summer'], ['autumn'], ['winter']]);
  });
});

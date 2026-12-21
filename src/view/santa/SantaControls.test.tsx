import { describe, expect, it } from 'bun:test';
import { fireEvent, render } from '@testing-library/react';
import { createFakeSantaViewModel } from '../../test-utils';
import { SantaControls } from './SantaControls';

describe('SantaControls', () => {
  it('starts each of the four stories', () => {
    const { viewModel, startStage } = createFakeSantaViewModel();
    const { getByText } = render(<SantaControls santa={viewModel} />);
    fireEvent.click(getByText(/Story 1/));
    fireEvent.click(getByText(/Story 2/));
    fireEvent.click(getByText(/Story 3/));
    fireEvent.click(getByText(/Story 4/));
    expect(startStage.mock.calls).toEqual([[1], [2], [3], [4]]);
  });
});

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TimelineSimulator from '../../TimelineSimulator';

describe('TimelineSimulator', () => {
  it('renders the timeline header', () => {
    render(<TimelineSimulator />);
    expect(screen.getByText(/Election Timeline/i)).toBeInTheDocument();
  });
});

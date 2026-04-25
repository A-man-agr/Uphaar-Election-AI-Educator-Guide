import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import EVMSimulator from '../../EVMSimulator';

describe('EVMSimulator', () => {
  it('renders EVM Simulator starting screen', () => {
    render(<EVMSimulator />);
    expect(screen.getByText(/Step inside the polling booth/i)).toBeInTheDocument();
  });

  it('navigates to candidate selection on next', () => {
    render(<EVMSimulator />);
    const nextBtn = screen.getByRole('button', { name: /start/i });
    fireEvent.click(nextBtn);
    expect(screen.getByText(/Electronic Voting Machine/i)).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import RegistrationSimulator from '../../RegistrationSimulator';

describe('RegistrationSimulator', () => {
  it('renders the registration simulator', () => {
    render(<RegistrationSimulator />);
    expect(screen.getByText(/Voter Registration/i)).toBeInTheDocument();
  });
});

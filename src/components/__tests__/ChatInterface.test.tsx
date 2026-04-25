import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ChatInterface from '../ChatInterface';

// Mock the framer-motion library to bypass complex animations in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

// Mock the components that are lazy loaded
vi.mock('../TimelineSimulator', () => ({ default: () => <div data-testid="timeline-sim">Timeline Simulator</div> }));
vi.mock('../RegistrationSimulator', () => ({ default: () => <div data-testid="registration-sim">Registration Simulator</div> }));
vi.mock('../EVMSimulator', () => ({ default: () => <div data-testid="evm-sim">EVM Simulator</div> }));

describe('ChatInterface', () => {
  it('renders the initial Mitra welcome message', () => {
    render(<ChatInterface />);
    expect(screen.getByText(/Namaste! 🙏 I'm Mitra, your Interactive Indian Election Guide./i)).toBeInTheDocument();
  });

  it('updates input field on user typing', () => {
    render(<ChatInterface />);
    const input = screen.getByPlaceholderText('Ask Mitra about Indian elections…') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'How do I vote?' } });
    expect(input.value).toBe('How do I vote?');
  });

  it('disables the send button when input is empty', () => {
    render(<ChatInterface />);
    const button = screen.getByRole('button', { name: /send message/i });
    expect(button).toBeDisabled();
  });

  it('enables the send button when input has text', () => {
    render(<ChatInterface />);
    const input = screen.getByPlaceholderText('Ask Mitra about Indian elections…');
    const button = screen.getByRole('button', { name: /send message/i });
    
    fireEvent.change(input, { target: { value: 'How do I vote?' } });
    expect(button).not.toBeDisabled();
  });

});

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('Uphaar Election App', () => {
  it('renders the main chat interface header', () => {
    render(<App />);
    expect(screen.getByText('Interactive Election Assistant')).toBeInTheDocument();
  });

});

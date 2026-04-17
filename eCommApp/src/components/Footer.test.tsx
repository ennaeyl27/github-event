import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from './Footer';

describe('Footer', () => {
  it('should render footer element', () => {
    render(<Footer />);
    const footer = document.querySelector('footer');
    expect(footer).toBeInTheDocument();
  });

  it('should render copyright text', () => {
    render(<Footer />);
    expect(screen.getByText(/©.*The Daily Harvest/i)).toBeInTheDocument();
  });

  it('should have footer class', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toHaveClass('app-footer');
  });
});

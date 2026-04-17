import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import HomePage from './HomePage';

// Mock components
vi.mock('./Header', () => ({
  default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
  default: () => <div data-testid="footer">Footer</div>
}));

describe('HomePage', () => {
  it('should render home page title', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Welcome to the The Daily Harvest!');
  });

  it('should render welcome message', () => {
    render(<HomePage />);
    expect(screen.getByText(/Check out our products page/i)).toBeInTheDocument();
  });

  it('should render Header component', () => {
    render(<HomePage />);
    expect(screen.getByTestId('header')).toBeInTheDocument();
  });

  it('should render Footer component', () => {
    render(<HomePage />);
    expect(screen.getByTestId('footer')).toBeInTheDocument();
  });

  it('should have app and main-content classes', () => {
    const { container } = render(<HomePage />);
    expect(container.querySelector('.app')).toBeInTheDocument();
    expect(container.querySelector('.main-content')).toBeInTheDocument();
  });
});

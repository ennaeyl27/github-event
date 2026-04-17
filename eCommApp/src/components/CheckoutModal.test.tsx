import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import CheckoutModal from './CheckoutModal';

describe('CheckoutModal', () => {
  const mockOnConfirm = vi.fn();
  const mockOnCancel = vi.fn();

  beforeEach(() => {
    mockOnConfirm.mockClear();
    mockOnCancel.mockClear();
  });

  it('should render modal', () => {
    render(<CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />);
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();
  });

  it('should render confirmation message', () => {
    render(<CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />);
    expect(screen.getByText('Do you want to proceed with the checkout?')).toBeInTheDocument();
  });

  it('should render Continue Checkout button', () => {
    render(<CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />);
    expect(screen.getByRole('button', { name: 'Continue Checkout' })).toBeInTheDocument();
  });

  it('should render Return to cart button', () => {
    render(<CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />);
    expect(screen.getByRole('button', { name: 'Return to cart' })).toBeInTheDocument();
  });

  it('should call onConfirm when Continue Checkout button is clicked', () => {
    render(<CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />);
    fireEvent.click(screen.getByRole('button', { name: 'Continue Checkout' }));
    expect(mockOnConfirm).toHaveBeenCalled();
  });

  it('should call onCancel when Return to cart button is clicked', () => {
    render(<CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />);
    fireEvent.click(screen.getByRole('button', { name: 'Return to cart' }));
    expect(mockOnCancel).toHaveBeenCalled();
  });

  it('should have modal backdrop class', () => {
    const { container } = render(
      <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
    );
    expect(container.querySelector('.modal-backdrop')).toBeInTheDocument();
  });

  it('should have modal content class', () => {
    const { container } = render(
      <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
    );
    expect(container.querySelector('.modal-content')).toBeInTheDocument();
  });

  it('should have checkout-modal-actions class', () => {
    const { container } = render(
      <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
    );
    expect(container.querySelector('.checkout-modal-actions')).toBeInTheDocument();
  });

  it('should have cancel button with cancel-btn class', () => {
    render(<CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />);
    const cancelBtn = screen.getByRole('button', { name: 'Return to cart' });
    expect(cancelBtn).toHaveClass('cancel-btn');
  });
});

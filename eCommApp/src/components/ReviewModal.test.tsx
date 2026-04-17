import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ReviewModal from './ReviewModal';
import { Product, Review } from '../types';

describe('ReviewModal', () => {
  const mockOnClose = vi.fn();
  const mockOnSubmit = vi.fn();

  const mockProduct: Product = {
    id: '1',
    name: 'Test Product',
    price: 29.99,
    description: 'A test product',
    image: 'test.jpg',
    reviews: [
      {
        author: 'John Doe',
        comment: 'Great product!',
        date: '2025-01-01T12:00:00Z'
      }
    ],
    inStock: true
  };

  beforeEach(() => {
    mockOnClose.mockClear();
    mockOnSubmit.mockClear();
  });

  it('should not render when product is null', () => {
    const { container } = render(
      <ReviewModal product={null} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('should render modal when product is provided', () => {
    render(
      <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );
    expect(screen.getByText(/Reviews for Test Product/i)).toBeInTheDocument();
  });

  it('should render existing reviews', () => {
    render(
      <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Great product!')).toBeInTheDocument();
  });

  it('should show "No reviews yet" for product with no reviews', () => {
    const productNoReviews = { ...mockProduct, reviews: [] };
    render(
      <ReviewModal product={productNoReviews} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );
    expect(screen.getByText('No reviews yet.')).toBeInTheDocument();
  });

  it('should render review form', () => {
    render(
      <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );
    expect(screen.getByPlaceholderText('Your name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your review')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });

  it('should render close button', () => {
    render(
      <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });

  it('should call onClose when close button is clicked', () => {
    render(
      <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('should call onClose when backdrop is clicked', () => {
    render(
      <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );
    const backdrop = screen.getByText(/Reviews for Test Product/i).closest('.modal-backdrop');
    fireEvent.click(backdrop!);
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('should not close modal when modal content is clicked', () => {
    render(
      <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );
    const modalContent = screen.getByText(/Reviews for Test Product/i).closest('.modal-content');
    fireEvent.click(modalContent!);
    expect(mockOnClose).not.toHaveBeenCalled();
  });

  it('should submit review with author and comment', () => {
    render(
      <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );

    const authorInput = screen.getByPlaceholderText('Your name');
    const commentInput = screen.getByPlaceholderText('Your review');
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(authorInput, { target: { value: 'Jane Doe' } });
    fireEvent.change(commentInput, { target: { value: 'Excellent product!' } });
    fireEvent.click(submitButton);

    expect(mockOnSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        author: 'Jane Doe',
        comment: 'Excellent product!'
      })
    );
  });

  it('should set review date to current date', () => {
    render(
      <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );

    const authorInput = screen.getByPlaceholderText('Your name');
    const commentInput = screen.getByPlaceholderText('Your review');
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(authorInput, { target: { value: 'Jane Doe' } });
    fireEvent.change(commentInput, { target: { value: 'Excellent product!' } });
    
    const beforeSubmit = new Date();
    fireEvent.click(submitButton);
    const afterSubmit = new Date();

    expect(mockOnSubmit).toHaveBeenCalled();
    const call = mockOnSubmit.mock.calls[0][0];
    const reviewDate = new Date(call.date);
    expect(reviewDate.getTime()).toBeGreaterThanOrEqual(beforeSubmit.getTime());
    expect(reviewDate.getTime()).toBeLessThanOrEqual(afterSubmit.getTime());
  });

  it('should reset form after submission', () => {
    render(
      <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
    );

    const authorInput = screen.getByPlaceholderText('Your name') as HTMLInputElement;
    const commentInput = screen.getByPlaceholderText('Your review') as HTMLTextAreaElement;
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(authorInput, { target: { value: 'Jane Doe' } });
    fireEvent.change(commentInput, { target: { value: 'Excellent product!' } });
    fireEvent.click(submitButton);

    expect(authorInput.value).toBe('');
    expect(commentInput.value).toBe('');
  });
});

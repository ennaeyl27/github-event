import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import AdminPage from './AdminPage';

// Mock components
vi.mock('./Header', () => ({
  default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
  default: () => <div data-testid="footer">Footer</div>
}));

describe('AdminPage', () => {
  const renderAdminPage = () => {
    render(
      <BrowserRouter>
        <AdminPage />
      </BrowserRouter>
    );
  };

  it('should render admin portal title', () => {
    renderAdminPage();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Welcome to the admin portal.');
  });

  it('should render sale percent label', () => {
    renderAdminPage();
    expect(screen.getByLabelText(/Set Sale Percent/i)).toBeInTheDocument();
  });

  it('should render sale percent input', () => {
    renderAdminPage();
    const input = screen.getByDisplayValue('0') as HTMLInputElement;
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('id', 'salePercent');
  });

  it('should render Submit button', () => {
    renderAdminPage();
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });

  it('should render End Sale button', () => {
    renderAdminPage();
    expect(screen.getByRole('button', { name: 'End Sale' })).toBeInTheDocument();
  });

  it('should render Back to Storefront button', () => {
    renderAdminPage();
    expect(screen.getByRole('button', { name: 'Back to Storefront' })).toBeInTheDocument();
  });

  it('should update input value on change', () => {
    renderAdminPage();
    const input = screen.getByDisplayValue('0') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '25' } });
    expect(input.value).toBe('25');
  });

  it('should set sale percent when valid number is submitted', () => {
    renderAdminPage();
    const input = screen.getByDisplayValue('0') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(input, { target: { value: '20' } });
    fireEvent.click(submitButton);

    expect(screen.getByText(/All products are 20% off!/i)).toBeInTheDocument();
  });

  it('should show "No sale active" when sale percent is 0', () => {
    renderAdminPage();
    expect(screen.getByText(/No sale active./i)).toBeInTheDocument();
  });

  it('should clear sale when End Sale button is clicked', () => {
    renderAdminPage();
    const input = screen.getByDisplayValue('0') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: 'Submit' });
    const endSaleButton = screen.getByRole('button', { name: 'End Sale' });

    fireEvent.change(input, { target: { value: '15' } });
    fireEvent.click(submitButton);
    expect(screen.getByText(/All products are 15% off!/i)).toBeInTheDocument();

    fireEvent.click(endSaleButton);
    expect(screen.getByText(/No sale active./i)).toBeInTheDocument();
  });

  it('should show error for invalid input', () => {
    renderAdminPage();
    const input = screen.getByDisplayValue('0') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(input, { target: { value: 'invalid' } });
    fireEvent.click(submitButton);

    expect(screen.getByText(/Invalid input/i)).toBeInTheDocument();
  });

  it('should not show error message when valid input is submitted', () => {
    renderAdminPage();
    const input = screen.getByDisplayValue('0') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(input, { target: { value: '30' } });
    fireEvent.click(submitButton);

    expect(screen.queryByText(/Invalid input/i)).not.toBeInTheDocument();
  });

  it('should render Header and Footer', () => {
    renderAdminPage();
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('footer')).toBeInTheDocument();
  });

  it('should have back to storefront link pointing to home', () => {
    renderAdminPage();
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/');
  });

  it('should handle decimal sale percentages', () => {
    renderAdminPage();
    const input = screen.getByDisplayValue('0') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(input, { target: { value: '12.5' } });
    fireEvent.click(submitButton);

    expect(screen.getByText(/All products are 12.5% off!/i)).toBeInTheDocument();
  });

  it('should handle large sale percentages', () => {
    renderAdminPage();
    const input = screen.getByDisplayValue('0') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(input, { target: { value: '100' } });
    fireEvent.click(submitButton);

    expect(screen.getByText(/All products are 100% off!/i)).toBeInTheDocument();
  });
});

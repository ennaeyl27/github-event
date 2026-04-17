import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import Header from './Header';

describe('Header', () => {
  const renderHeader = () => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );
  };

  it('should render the header title', () => {
    renderHeader();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The Daily Harvest');
  });

  it('should render navigation links', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Products' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cart' })).toBeInTheDocument();
  });

  it('should render Admin Login button', () => {
    renderHeader();
    expect(screen.getByRole('button', { name: 'Admin Login' })).toBeInTheDocument();
  });

  it('should have correct navigation links href', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Products' })).toHaveAttribute('href', '/products');
    expect(screen.getByRole('link', { name: 'Cart' })).toHaveAttribute('href', '/cart');
  });

  it('should render header element', () => {
    renderHeader();
    const header = screen.getByRole('heading', { level: 1 });
    expect(header.closest('header')).toHaveClass('app-header');
  });
});

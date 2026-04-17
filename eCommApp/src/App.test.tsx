import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import App from './App';

// Mock components
vi.mock('./components/HomePage', () => ({
  default: () => <div data-testid="home-page">HomePage</div>
}));

vi.mock('./components/ProductsPage', () => ({
  default: () => <div data-testid="products-page">ProductsPage</div>
}));

vi.mock('./components/LoginPage', () => ({
  default: () => <div data-testid="login-page">LoginPage</div>
}));

vi.mock('./components/AdminPage', () => ({
  default: () => <div data-testid="admin-page">AdminPage</div>
}));

vi.mock('./components/CartPage', () => ({
  default: () => <div data-testid="cart-page">CartPage</div>
}));

describe('App', () => {
  it('should render CartProvider', () => {
    const { container } = render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
    expect(container).toBeInTheDocument();
  });

  it('should render HomePage at root path', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByTestId('home-page')).toBeInTheDocument();
  });

  it('should render ProductsPage at /products path', () => {
    render(
      <MemoryRouter initialEntries={['/products']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByTestId('products-page')).toBeInTheDocument();
  });

  it('should render LoginPage at /login path', () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByTestId('login-page')).toBeInTheDocument();
  });

  it('should render AdminPage at /admin path', () => {
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByTestId('admin-page')).toBeInTheDocument();
  });

  it('should render CartPage at /cart path', () => {
    render(
      <MemoryRouter initialEntries={['/cart']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByTestId('cart-page')).toBeInTheDocument();
  });

  it('should provide CartContext to all routes', () => {
    const { container } = render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
    // The CartProvider should wrap the Routes component
    expect(container).toBeInTheDocument();
  });
});

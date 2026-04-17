import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import ProductsPage from './ProductsPage';
import { CartProvider } from '../context/CartContext';

// Mock components
vi.mock('./Header', () => ({
  default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
  default: () => <div data-testid="footer">Footer</div>
}));

vi.mock('./ReviewModal', () => ({
  default: ({ product, onClose }: any) => (
    product && (
      <div data-testid="review-modal">
        <button onClick={onClose} data-testid="close-review-modal">
          Close
        </button>
      </div>
    )
  )
}));

// Mock fetch
globalThis.fetch = vi.fn() as any;

// Helper to get unique product for each file to avoid duplicate key warnings
const getProductByUrl = (url: string) => {
  const productMap: Record<string, any> = {
    'apple.json': { id: 'apple-1', name: 'Apple', price: 2.99, image: 'apple.jpg', reviews: [], inStock: true },
    'grapes.json': { id: 'grapes-2', name: 'Grapes', price: 4.99, image: 'grapes.jpg', reviews: [], inStock: true },
    'orange.json': { id: 'orange-3', name: 'Orange', price: 3.99, image: 'orange.jpg', reviews: [], inStock: true },
    'pear.json': { id: 'pear-4', name: 'Pear', price: 3.49, image: 'pear.jpg', reviews: [], inStock: true }
  };

  const fileName = url.split('/').pop();
  return productMap[fileName || ''];
};

describe('ProductsPage', () => {
  beforeEach(() => {
    (globalThis.fetch as any).mockClear();
  });

  const renderProductsPage = () => {
    render(
      <BrowserRouter>
        <CartProvider>
          <ProductsPage />
        </CartProvider>
      </BrowserRouter>
    );
  };

  it('should render loading state initially', () => {
    (globalThis.fetch as any).mockImplementationOnce(
      () => new Promise(() => {}) // Never resolves
    );
    renderProductsPage();
    expect(screen.getByText('Loading products...')).toBeInTheDocument();
  });

  it('should render Our Products heading after loading', async () => {
    (globalThis.fetch as any).mockImplementation((url: string) => {
      const product = getProductByUrl(url);
      if (!product) {
        return Promise.reject(new Error(`Unknown file: ${url}`));
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(product)
      });
    });

    renderProductsPage();

    await waitFor(() => {
      expect(screen.getByText('Our Products')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('should render Header and Footer on load', async () => {
    (globalThis.fetch as any).mockImplementation((url: string) => {
      const product = getProductByUrl(url);
      if (!product) {
        return Promise.reject(new Error(`Unknown file: ${url}`));
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(product)
      });
    });

    renderProductsPage();

    await waitFor(() => {
      expect(screen.getByTestId('header')).toBeInTheDocument();
      expect(screen.getByTestId('footer')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('should handle fetch error gracefully', async () => {
    (globalThis.fetch as any).mockImplementation(() =>
      Promise.reject(new Error('Fetch failed'))
    );

    renderProductsPage();

    await waitFor(() => {
      expect(screen.getByText('Our Products')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('should display Add to Cart button for in-stock products', async () => {
    (globalThis.fetch as any).mockImplementation((url: string) => {
      const product = getProductByUrl(url);
      if (!product) {
        return Promise.reject(new Error(`Unknown file: ${url}`));
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(product)
      });
    });

    renderProductsPage();

    await waitFor(() => {
      const buttons = screen.getAllByRole('button').filter(b => b.textContent?.includes('Add to Cart'));
      expect(buttons.length).toBeGreaterThan(0);
    }, { timeout: 3000 });
  });

  it('should open review modal when product image is clicked', async () => {
    (globalThis.fetch as any).mockImplementation((url: string) => {
      const product = getProductByUrl(url);
      if (!product) {
        return Promise.reject(new Error(`Unknown file: ${url}`));
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(product)
      });
    });

    renderProductsPage();

    await waitFor(() => {
      const images = screen.getAllByAltText('Apple');
      expect(images.length).toBeGreaterThan(0);
      fireEvent.click(images[0]);
    }, { timeout: 3000 });

    await waitFor(() => {
      expect(screen.getByTestId('review-modal')).toBeInTheDocument();
    }, { timeout: 3000 });
  });
});

import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { CartProvider, CartContext } from './CartContext';
import { ReactNode, useContext } from 'react';

// Helper component to access CartContext
const CartConsumer = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('CartContext not found');
  }

  return (
    <div>
      <div data-testid="cart-items-count">{context.cartItems.length}</div>
      <div data-testid="cart-items-json">{JSON.stringify(context.cartItems)}</div>
      <button
        onClick={() =>
          context.addToCart({
            id: '1',
            name: 'Test Product',
            price: 29.99,
            reviews: [],
            inStock: true
          })
        }
        data-testid="add-to-cart-btn"
      >
        Add to Cart
      </button>
      <button onClick={() => context.clearCart()} data-testid="clear-cart-btn">
        Clear Cart
      </button>
    </div>
  );
};

describe('CartContext', () => {
  it('should provide initial empty cart', () => {
    render(
      <CartProvider>
        <CartConsumer />
      </CartProvider>
    );

    expect(screen.getByTestId('cart-items-count')).toHaveTextContent('0');
  });

  it('should add product to cart', async () => {
    const { user } = await import('@testing-library/user-event').then(m => ({ user: m.default }));
    render(
      <CartProvider>
        <CartConsumer />
      </CartProvider>
    );

    const addBtn = screen.getByTestId('add-to-cart-btn');
    await user.click(addBtn);

    expect(screen.getByTestId('cart-items-count')).toHaveTextContent('1');
  });

  it('should increase quantity when adding same product twice', async () => {
    const { user } = await import('@testing-library/user-event').then(m => ({ user: m.default }));
    render(
      <CartProvider>
        <CartConsumer />
      </CartProvider>
    );

    const addBtn = screen.getByTestId('add-to-cart-btn');
    await user.click(addBtn);
    await user.click(addBtn);

    const cartItems = JSON.parse(screen.getByTestId('cart-items-json').textContent || '[]');
    expect(cartItems).toHaveLength(1);
    expect(cartItems[0].quantity).toBe(2);
  });

  it('should clear cart', async () => {
    const { user } = await import('@testing-library/user-event').then(m => ({ user: m.default }));
    render(
      <CartProvider>
        <CartConsumer />
      </CartProvider>
    );

    const addBtn = screen.getByTestId('add-to-cart-btn');
    await user.click(addBtn);
    expect(screen.getByTestId('cart-items-count')).toHaveTextContent('1');

    const clearBtn = screen.getByTestId('clear-cart-btn');
    await user.click(clearBtn);
    expect(screen.getByTestId('cart-items-count')).toHaveTextContent('0');
  });

  it('should throw error when CartContext is used outside provider', () => {
    // This should throw an error
    expect(() => {
      render(<CartConsumer />);
    }).toThrow('CartContext not found');
  });
});

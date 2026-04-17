import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import CartPage from './CartPage';
import { CartContext, CartItem } from '../context/CartContext';

// Mock components
vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

vi.mock('./CheckoutModal', () => ({
    default: ({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) => (
        <div data-testid="checkout-modal">
            <button onClick={onConfirm} data-testid="confirm-checkout">Confirm</button>
            <button onClick={onCancel} data-testid="cancel-checkout">Cancel</button>
        </div>
    )
}));

const mockCartItems: CartItem[] = [
    {
        id: '1',
        name: 'Test Product 1',
        price: 29.99,
        quantity: 2,
        image: 'test1.jpg',
        reviews: [],
        inStock: true
    },
    {
        id: '2',
        name: 'Test Product 2',
        price: 49.99,
        quantity: 1,
        image: 'test2.jpg',
        reviews: [],
        inStock: true
    }
];

const mockCartContext = {
    cartItems: mockCartItems,
    addToCart: vi.fn(),
    updateQuantity: vi.fn(),
    removeFromCart: vi.fn(),
    clearCart: vi.fn()
};

const renderWithCartContext = (cartContext = mockCartContext) => {
    return render(
        <CartContext.Provider value={cartContext}>
            <CartPage />
        </CartContext.Provider>
    );
};

describe('CartPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('displays cart items when cart has items', () => {
        renderWithCartContext();
        
        expect(screen.getByText('Your Cart')).toBeInTheDocument();
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
        expect(screen.getByText('Price: $29.99')).toBeInTheDocument();
        expect(screen.getByText('Price: $49.99')).toBeInTheDocument();
    });

    it('displays subtotals and cart total', () => {
        renderWithCartContext();

        // item 1: 29.99 * 2 = 59.98, item 2: 49.99 * 1 = 49.99, total = 109.97
        expect(screen.getByText('Subtotal: $59.98')).toBeInTheDocument();
        expect(screen.getByText('Subtotal: $49.99')).toBeInTheDocument();
        expect(screen.getByText('Total: $109.97')).toBeInTheDocument();
    });

    it('shows quantity controls for each item', () => {
        renderWithCartContext();

        const decreaseButtons = screen.getAllByRole('button', { name: /decrease quantity/i });
        const increaseButtons = screen.getAllByRole('button', { name: /increase quantity/i });

        expect(decreaseButtons).toHaveLength(2);
        expect(increaseButtons).toHaveLength(2);
    });

    it('calls updateQuantity with incremented value when + is clicked', () => {
        renderWithCartContext();

        const increaseButtons = screen.getAllByRole('button', { name: /increase quantity/i });
        fireEvent.click(increaseButtons[0]);

        expect(mockCartContext.updateQuantity).toHaveBeenCalledWith('1', 3);
    });

    it('calls updateQuantity with decremented value when - is clicked', () => {
        renderWithCartContext();

        const decreaseButtons = screen.getAllByRole('button', { name: /decrease quantity/i });
        fireEvent.click(decreaseButtons[0]);

        expect(mockCartContext.updateQuantity).toHaveBeenCalledWith('1', 1);
    });

    it('calls removeFromCart when Remove button is clicked', () => {
        renderWithCartContext();

        const removeButton = screen.getByRole('button', { name: /remove test product 1/i });
        fireEvent.click(removeButton);

        expect(mockCartContext.removeFromCart).toHaveBeenCalledWith('1');
    });

    it('displays empty cart message when cart is empty', () => {
        renderWithCartContext({ ...mockCartContext, cartItems: [] });

        expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    });
});

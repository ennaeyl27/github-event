import { render, screen, fireEvent, waitFor } from '@testing-library/react';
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
        expect(screen.getByText('Quantity: 2')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 1')).toBeInTheDocument();
    });

    it('displays empty cart message when cart is empty', () => {
        const emptyCartContext = {
            cartItems: [],
            addToCart: vi.fn(),
            clearCart: vi.fn()
        };
        renderWithCartContext(emptyCartContext);
        
        expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
        expect(screen.queryByText('Test Product 1')).not.toBeInTheDocument();
    });

    it('should render Header and Footer', () => {
        renderWithCartContext();
        
        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('should display Checkout button when cart has items', () => {
        renderWithCartContext();
        
        expect(screen.getByRole('button', { name: 'Checkout' })).toBeInTheDocument();
    });

    it('should not display Checkout button when cart is empty', () => {
        const emptyCartContext = {
            cartItems: [],
            addToCart: vi.fn(),
            clearCart: vi.fn()
        };
        renderWithCartContext(emptyCartContext);
        
        expect(screen.queryByRole('button', { name: 'Checkout' })).not.toBeInTheDocument();
    });

    it('should show checkout modal when Checkout button is clicked', () => {
        renderWithCartContext();
        const checkoutBtn = screen.getByRole('button', { name: 'Checkout' });
        
        fireEvent.click(checkoutBtn);
        
        expect(screen.getByTestId('checkout-modal')).toBeInTheDocument();
    });

    it('should clear cart and show success message when checkout is confirmed', async () => {
        renderWithCartContext();
        const checkoutBtn = screen.getByRole('button', { name: 'Checkout' });
        
        fireEvent.click(checkoutBtn);
        const confirmBtn = screen.getByTestId('confirm-checkout');
        fireEvent.click(confirmBtn);
        
        await waitFor(() => {
            expect(screen.getByText('Your order has been processed!')).toBeInTheDocument();
            expect(mockCartContext.clearCart).toHaveBeenCalled();
        });
    });

    it('should display ordered items after successful checkout', async () => {
        renderWithCartContext();
        const checkoutBtn = screen.getByRole('button', { name: 'Checkout' });
        
        fireEvent.click(checkoutBtn);
        const confirmBtn = screen.getByTestId('confirm-checkout');
        fireEvent.click(confirmBtn);
        
        await waitFor(() => {
            expect(screen.getByText('Test Product 1')).toBeInTheDocument();
            expect(screen.getByText('Test Product 2')).toBeInTheDocument();
        });
    });

    it('should hide checkout modal when cancel is clicked', () => {
        renderWithCartContext();
        const checkoutBtn = screen.getByRole('button', { name: 'Checkout' });
        
        fireEvent.click(checkoutBtn);
        expect(screen.getByTestId('checkout-modal')).toBeInTheDocument();
        
        const cancelBtn = screen.getByTestId('cancel-checkout');
        fireEvent.click(cancelBtn);
        
        expect(screen.queryByTestId('checkout-modal')).not.toBeInTheDocument();
    });

    it('should display product images in cart', () => {
        renderWithCartContext();
        
        const images = screen.getAllByRole('img');
        expect(images.length).toBe(2);
        expect(images[0]).toHaveAttribute('src', 'products/productImages/test1.jpg');
        expect(images[1]).toHaveAttribute('src', 'products/productImages/test2.jpg');
    });

    it('should display all product details correctly', () => {
        renderWithCartContext();
        
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
        expect(screen.getByText('Price: $29.99')).toBeInTheDocument();
        expect(screen.getByText('Price: $49.99')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 2')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 1')).toBeInTheDocument();
    });

    it('should throw error when CartContext is not provided', () => {
        expect(() => {
            render(<CartPage />);
        }).toThrow('CartContext must be used within a CartProvider');
    });
});

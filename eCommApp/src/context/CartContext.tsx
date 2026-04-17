import React, { createContext, useState, ReactNode } from 'react';
import { Product } from '../types';

export interface CartItem extends Omit<Product, 'id'> {
    id: string;
    quantity: number;
}

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (product: Product) => void;
    updateQuantity: (id: string, quantity: number) => void;
    removeFromCart: (id: string) => void;
    clearCart: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    const addToCart = (product: Product) => {
        if (!product.id) return;
        const id = product.id;
        setCartItems(prevItems => {
            const itemInCart = prevItems.find(item => item.id === id);
            if (itemInCart) {
                return prevItems.map(item =>
                    item.id === id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                return [...prevItems, { ...product, id, quantity: 1 }];
            }
        });
    };

    const updateQuantity = (id: string, quantity: number) => {
        if (quantity <= 0) {
            setCartItems(prevItems => prevItems.filter(item => item.id !== id));
        } else {
            setCartItems(prevItems =>
                prevItems.map(item =>
                    item.id === id ? { ...item, quantity } : item
                )
            );
        }
    };

    const removeFromCart = (id: string) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

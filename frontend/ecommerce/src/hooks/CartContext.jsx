// src/hooks/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const saved = localStorage.getItem("luxe_cart");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // Persist to localStorage whenever cart changes
    useEffect(() => {
        localStorage.setItem("luxe_cart", JSON.stringify(cartItems));
    }, [cartItems]);

    // Each unique item = id + selectedSize + selectedColor combo
    const addToCart = (product) => {
        setCartItems((prev) => {
            const existing = prev.find(
                (item) =>
                    item.id === product.id &&
                    item.selectedSize === product.selectedSize &&
                    item.selectedColor === product.selectedColor
            );
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id &&
                        item.selectedSize === product.selectedSize &&
                        item.selectedColor === product.selectedColor
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    // Remove by id + size + color
    const removeFromCart = (id, selectedSize, selectedColor) => {
        setCartItems((prev) =>
            prev.filter(
                (item) =>
                    !(
                        item.id === id &&
                        item.selectedSize === selectedSize &&
                        item.selectedColor === selectedColor
                    )
            )
        );
    };

    // Update qty by id + size + color
    const updateQuantity = (id, selectedSize, selectedColor, quantity) => {
        if (quantity < 1) return;
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id &&
                    item.selectedSize === selectedSize &&
                    item.selectedColor === selectedColor
                    ? { ...item, quantity }
                    : item
            )
        );
    };

    const clearCart = () => setCartItems([]);

    return (
        <CartContext.Provider
            value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
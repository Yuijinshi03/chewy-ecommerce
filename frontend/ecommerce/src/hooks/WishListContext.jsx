// frontend/ecommerce/src/hooks/WishlistContext.jsx

import React, { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {

    // ── Load from localStorage on first render ─────────────
    const [wishlistItems, setWishlistItems] = useState(() => {
        try {
            const saved = localStorage.getItem("luxe_wishlist");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // ── Save to localStorage whenever wishlist changes ──────
    useEffect(() => {
        localStorage.setItem("luxe_wishlist", JSON.stringify(wishlistItems));
    }, [wishlistItems]);

    // ── Add product to wishlist ─────────────────────────────
    const addToWishlist = (product) => {
        setWishlistItems(prev => {
            // Don't add duplicates
            if (prev.find(p => p.id === product.id)) return prev;
            return [...prev, product];
        });
    };

    // ── Remove product from wishlist ────────────────────────
    const removeFromWishlist = (productId) => {
        setWishlistItems(prev => prev.filter(p => p.id !== productId));
    };

    // ── Toggle — if in wishlist remove it, if not add it ───
    const toggleWishlist = (product) => {
        const isWished = wishlistItems.find(p => p.id === product.id);
        if (isWished) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    // ── Check if a product is wishlisted ───────────────────
    const isWished = (productId) => {
        return !!wishlistItems.find(p => p.id === productId);
    };

    return (
        <WishlistContext.Provider value={{
            wishlistItems,
            addToWishlist,
            removeFromWishlist,
            toggleWishlist,
            isWished,
        }}>
            {children}
        </WishlistContext.Provider>
    );
}

// ── Custom hook — same pattern as useCart ──────────────────
export function useWishlist() {
    return useContext(WishlistContext);
}
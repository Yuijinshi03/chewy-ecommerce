// frontend/ecommerce/src/components/layout/Header.jsx

import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/AuthContext";
import { useCart } from "../../hooks/CartContext";
import { useWishlist } from "../../hooks/WishListContext";

export default function Header() {
    const { user, logout } = useAuth();
    const { cartItems } = useCart();
    const { wishlistItems } = useWishlist();
    const navigate = useNavigate();
    const location = useLocation();

    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const wishlistCount = wishlistItems.length;

    const navLinks = [
        { label: "Home", path: "/" },
        { label: "Shop", path: "/shop" },
        { label: "About", path: "/about" },
        { label: "Contact", path: "/contact" },
    ];

    return (
        <header style={{
            backgroundColor: '#F7F5F2',
            borderBottom: '1px solid #E8E4DF',
            position: 'sticky',
            top: 0,
            zIndex: 50,
        }}>
            <div style={{
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '0 32px',
                height: '68px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
            }}>

                {/* ── LOGO ─────────────────────────────────── */}
                <div
                    onClick={() => navigate("/")}
                    style={{ cursor: 'pointer', userSelect: 'none' }}
                >
                    <h1 style={{
                        fontSize: '17px',
                        fontWeight: '800',
                        color: '#111111',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        margin: 0,
                    }}>
                        LUXE
                    </h1>
                    <p style={{
                        fontSize: '8px',
                        color: '#BBAEA0',
                        letterSpacing: '2.5px',
                        textTransform: 'uppercase',
                        margin: 0,
                        marginTop: '3px',
                    }}>
                        Fashion Store
                    </p>
                </div>

                {/* ── NAV LINKS ────────────────────────────── */}
                <nav style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '36px',
                }}>
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path;
                        return (
                            <button
                                key={link.label}
                                onClick={() => navigate(link.path)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '12px',
                                    fontWeight: '600',
                                    letterSpacing: '1.5px',
                                    textTransform: 'uppercase',
                                    color: isActive ? '#111111' : '#A89E92',
                                    borderBottom: isActive
                                        ? '1.5px solid #111111'
                                        : '1.5px solid transparent',
                                    paddingBottom: '2px',
                                    transition: 'color 0.2s, border-color 0.2s',
                                }}
                            >
                                {link.label}
                            </button>
                        );
                    })}
                </nav>

                {/* ── RIGHT SIDE ───────────────────────────── */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px',
                }}>

                    {/* ── AUTH LINK ──────────────────────────── */}
                    {user ? (
                        <button
                            onClick={() => navigate("/profile")}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '12px',
                                fontWeight: '600',
                                letterSpacing: '1px',
                                textTransform: 'uppercase',
                                color: '#111111',
                            }}
                        >
                            {user.name}
                        </button>
                    ) : (
                        <button
                            onClick={() => navigate("/login")}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '12px',
                                fontWeight: '600',
                                letterSpacing: '1px',
                                textTransform: 'uppercase',
                                color: '#A89E92',
                                transition: 'color 0.2s',
                            }}
                        >
                            Sign in
                        </button>
                    )}

                    {/* ── DIVIDER ────────────────────────────── */}
                    <div style={{
                        width: '1px',
                        height: '16px',
                        backgroundColor: '#DDD8D2',
                    }} />

                    {/* ── WISHLIST BUTTON ────────────────────── */}
                    <button
                        onClick={() => navigate("/wishlist")}
                        style={{
                            position: 'relative',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '20px',
                            color: location.pathname === '/wishlist'
                                ? '#A63D2F'
                                : '#A89E92',
                            lineHeight: 1,
                            padding: '4px',
                            transition: 'color 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = '#A63D2F'}
                        onMouseLeave={e => {
                            if (location.pathname !== '/wishlist')
                                e.currentTarget.style.color = '#A89E92';
                        }}
                    >
                        {wishlistCount > 0 ? '♥' : '♡'}

                        {/* Badge — shows count when items exist */}
                        {wishlistCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-4px',
                                right: '-4px',
                                backgroundColor: '#A63D2F',
                                color: '#ffffff',
                                fontSize: '9px',
                                fontWeight: '800',
                                borderRadius: '100px',
                                minWidth: '16px',
                                height: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '0 3px',
                            }}>
                                {wishlistCount}
                            </span>
                        )}
                    </button>

                    {/* ── DIVIDER ────────────────────────────── */}
                    <div style={{
                        width: '1px',
                        height: '16px',
                        backgroundColor: '#DDD8D2',
                    }} />

                    {/* ── CART BUTTON ────────────────────────── */}
                    <button
                        onClick={() => navigate("/cart")}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '9px 20px',
                            borderRadius: '2px',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: '700',
                            letterSpacing: '1.5px',
                            textTransform: 'uppercase',
                            backgroundColor: '#111111',
                            color: '#F7F5F2',
                            transition: 'background-color 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#A63D2F'}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#111111'}
                    >
                        <span>Cart</span>
                        {totalCount > 0 && (
                            <span style={{
                                backgroundColor: '#A63D2F',
                                color: '#ffffff',
                                fontSize: '10px',
                                fontWeight: '800',
                                borderRadius: '100px',
                                minWidth: '18px',
                                height: '18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '0 4px',
                            }}>
                                {totalCount}
                            </span>
                        )}
                    </button>

                </div>
            </div>
        </header>
    );
}
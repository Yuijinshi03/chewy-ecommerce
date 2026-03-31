// frontend/ecommerce/src/pages/Wishlist.jsx

import React from "react";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../hooks/WishListContext";
import ProductCard from "../components/products/ProductCard";

export default function Wishlist() {
    const { wishlistItems, removeFromWishlist } = useWishlist();
    const navigate = useNavigate();

    return (
        <main style={{
            backgroundColor: '#F7F5F2',
            minHeight: '100vh',
            fontFamily: 'system-ui, -apple-system, sans-serif',
        }}>
            <div style={{
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '52px 24px',
            }}>

                {/* ── PAGE HEADER ──────────────────────────── */}
                <div style={{ marginBottom: '48px' }}>
                    <p style={{
                        fontSize: '10px',
                        fontWeight: '700',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        color: '#A63D2F',
                        marginBottom: '8px',
                    }}>
                        Your Collection
                    </p>
                    <div style={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '12px',
                    }}>
                        <h1 style={{
                            fontSize: '36px',
                            fontWeight: '800',
                            color: '#111111',
                            letterSpacing: '-1px',
                            margin: 0,
                        }}>
                            Wishlist
                            <span style={{
                                fontSize: '16px',
                                fontWeight: '400',
                                color: '#A89E92',
                                marginLeft: '14px',
                                letterSpacing: '0px',
                            }}>
                                {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'}
                            </span>
                        </h1>

                        {/* Clear all button — only shows when items exist */}
                        {wishlistItems.length > 0 && (
                            <button
                                onClick={() => wishlistItems.forEach(p => removeFromWishlist(p.id))}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '11px',
                                    fontWeight: '600',
                                    letterSpacing: '1px',
                                    color: '#A89E92',
                                    textTransform: 'uppercase',
                                    transition: 'color 0.2s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.color = '#A63D2F'}
                                onMouseLeave={e => e.currentTarget.style.color = '#A89E92'}
                            >
                                Clear All
                            </button>
                        )}
                    </div>

                    {/* Divider */}
                    <div style={{
                        height: '1px',
                        backgroundColor: '#E8E4DF',
                        marginTop: '24px',
                    }} />
                </div>

                {/* ── EMPTY STATE ──────────────────────────── */}
                {wishlistItems.length === 0 && (
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '100px 24px',
                        gap: '20px',
                        textAlign: 'center',
                    }}>
                        <span style={{
                            fontSize: '48px',
                            color: '#DDD8D2',
                            lineHeight: 1,
                        }}>
                            ♡
                        </span>
                        <p style={{
                            fontSize: '14px',
                            color: '#A89E92',
                            margin: 0,
                            lineHeight: 1.6,
                        }}>
                            Your wishlist is empty.
                            <br />
                            Save items you love by clicking the heart on any product.
                        </p>
                        <button
                            onClick={() => navigate('/shop')}
                            style={{
                                marginTop: '8px',
                                padding: '13px 32px',
                                backgroundColor: '#111111',
                                color: '#F7F5F2',
                                border: 'none',
                                borderRadius: '2px',
                                fontSize: '11px',
                                fontWeight: '700',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                cursor: 'pointer',
                                transition: 'background-color 0.2s',
                                fontFamily: 'system-ui, sans-serif',
                            }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#A63D2F'}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#111111'}
                        >
                            Browse Shop
                        </button>
                    </div>
                )}

                {/* ── WISHLIST GRID ─────────────────────────── */}
                {wishlistItems.length > 0 && (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                        gap: '2px',
                    }}>
                        {wishlistItems.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}

            </div>
        </main>
    );
}
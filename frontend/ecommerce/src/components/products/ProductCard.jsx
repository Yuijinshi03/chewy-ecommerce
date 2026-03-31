// frontend/ecommerce/src/components/products/ProductCard.jsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../../hooks/WishListContext";

export default function ProductCard({ product }) {
    const navigate = useNavigate();
    const [hovered, setHovered] = useState(false);
    const { toggleWishlist, isWished } = useWishlist();

    const wished = isWished(product.id);

    const visibleColors = product.colors?.slice(0, 4) || [];
    const extraColors = (product.colors?.length || 0) - 4;

    const sizes = product.sizes || [];
    const sizeRange = sizes.length > 1
        ? `${sizes[0]} – ${sizes[sizes.length - 1]}`
        : sizes[0] || '';

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                backgroundColor: '#F7F5F2',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 0,
                overflow: 'hidden',
                cursor: 'pointer',
            }}
        >
            {/* ── IMAGE ──────────────────────────────── */}
            <div
                onClick={() => navigate(`/product/${product.id}`)}
                style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '3 / 4',
                    overflow: 'hidden',
                    backgroundColor: '#EDEAE5',
                }}
            >
                <img
                    src={`http://localhost:3000${product.image_url}`}
                    alt={product.name}
                    onError={(e) =>
                        e.target.src = "https://placehold.co/400x530/EDEAE5/BBAEA0?text=LUXE"
                    }
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center top',
                        filter: hovered ? 'blur(2px) brightness(0.85)' : 'none',
                        transition: 'filter 0.35s ease',
                        display: 'block',
                    }}
                />

                {/* "View Item" text — fades in on hover */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: hovered ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                    pointerEvents: 'none',
                }}>
                    <span style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        color: '#ffffff',
                        fontFamily: 'system-ui, sans-serif',
                    }}>
                        View Item
                    </span>
                </div>

                {/* ── HEART — connected to WishlistContext ── */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product);
                    }}
                    style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '22px',
                        color: wished ? '#A63D2F' : 'rgba(255,255,255,0.85)',
                        transform: wished ? 'scale(1.2)' : 'scale(1)',
                        transition: 'transform 0.2s ease, color 0.2s ease',
                        lineHeight: 1,
                        padding: '4px',
                        zIndex: 2,
                        filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.35))',
                    }}
                >
                    {wished ? '♥' : '♡'}
                </button>
            </div>

            {/* ── INFO BELOW IMAGE ───────────────────── */}
            <div
                onClick={() => navigate(`/product/${product.id}`)}
                style={{
                    padding: '10px 2px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
            >
                {/* ROW 1 — Color dots LEFT, size range RIGHT */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {visibleColors.map((color, i) => (
                            <div
                                key={i}
                                style={{
                                    width: '10px',
                                    height: '10px',
                                    borderRadius: '50%',
                                    backgroundColor: color,
                                    border: '1px solid #E8E4DF',
                                    flexShrink: 0,
                                    outline: color === '#FFFFFF' || color === '#F7F5F2'
                                        ? '1px solid #BBAEA0'
                                        : 'none',
                                }}
                            />
                        ))}
                        {extraColors > 0 && (
                            <span style={{
                                fontSize: '10px',
                                color: '#A89E92',
                                fontWeight: '600',
                                marginLeft: '2px',
                            }}>
                                +{extraColors}
                            </span>
                        )}
                    </div>
                    <span style={{
                        fontSize: '9px',
                        fontWeight: '600',
                        letterSpacing: '0.8px',
                        color: '#A89E92',
                        textTransform: 'uppercase',
                    }}>
                        {sizeRange}
                    </span>
                </div>

                {/* ROW 2 — Category */}
                <span style={{
                    fontSize: '9px',
                    fontWeight: '700',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: '#A89E92',
                }}>
                    {product.category}
                </span>

                {/* ROW 3 — Product name */}
                <p style={{
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#111111',
                    margin: 0,
                    lineHeight: 1.35,
                    letterSpacing: '-0.1px',
                }}>
                    {product.name}
                </p>

                {/* ROW 4 — Price */}
                <p style={{
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#111111',
                    margin: 0,
                    letterSpacing: '0.1px',
                }}>
                    ${parseFloat(product.price).toFixed(2)}
                </p>
            </div>
        </div>
    );
}
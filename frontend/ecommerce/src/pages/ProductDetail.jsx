// frontend/ecommerce/src/pages/ProductDetail.jsx

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/CartContext";
import ProductCard from "../components/products/ProductCard";

// Maps hex values to readable color names for display
const hexToName = {
    "#111111": "Black",
    "#FFFFFF": "White",
    "#F7F5F2": "Cream",
    "#A89E92": "Warm Grey",
    "#A63D2F": "Red",
    "#1A3A5C": "Navy",
    "#4B3728": "Brown",
};

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    // ── Fetch product + all products ───────────────────────
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const [singleRes, allRes] = await Promise.all([
                    fetch(`http://localhost:3000/api/products/${id}`),
                    fetch(`http://localhost:3000/api/products`),
                ]);
                if (!singleRes.ok) throw new Error("Product not found");
                const singleData = await singleRes.json();
                const allData = await allRes.json();
                setProduct(singleData);
                setAllProducts(allData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
        setSelectedSize(null);
        setSelectedColor(null);
        setQuantity(1);
        setAdded(false);
    }, [id]);

    // ── Add to cart handler ────────────────────────────────
    const handleAddToCart = () => {
        if (!selectedSize || !selectedColor) return;
        addToCart({
            ...product,
            selectedSize,
            selectedColor: hexToName[selectedColor] || selectedColor,
            quantity,
            id: `${product.id}-${selectedSize}-${selectedColor}`,
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    // ── Related products ───────────────────────────────────
    const related = allProducts
        .filter(p => p.category === product?.category && String(p.id) !== String(id))
        .slice(0, 4);

    const canAddToCart = selectedSize && selectedColor && product?.stock > 0;

    // ── LOADING ────────────────────────────────────────────
    if (loading) {
        return (
            <>
                <style>{`
                    @keyframes shimmer {
                        0%   { background-position: 200% 0; }
                        100% { background-position: -200% 0; }
                    }
                `}</style>
                <main style={{
                    maxWidth: '1100px',
                    margin: '0 auto',
                    padding: '48px 24px',
                    fontFamily: 'system-ui, sans-serif',
                }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '64px',
                        alignItems: 'start',
                    }}>
                        <div style={{
                            aspectRatio: '1/1',
                            background: 'linear-gradient(90deg, #F0EDE8 25%, #E8E4DF 50%, #F0EDE8 75%)',
                            backgroundSize: '200% 100%',
                            animation: 'shimmer 1.5s infinite',
                        }} />
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingTop: '8px' }}>
                            {[100, 260, 80, 320, 220].map((w, i) => (
                                <div key={i} style={{
                                    height: i === 1 ? '40px' : '14px',
                                    width: `${w}px`,
                                    background: 'linear-gradient(90deg, #F0EDE8 25%, #E8E4DF 50%, #F0EDE8 75%)',
                                    backgroundSize: '200% 100%',
                                    animation: 'shimmer 1.5s infinite',
                                }} />
                            ))}
                        </div>
                    </div>
                </main>
            </>
        );
    }

    // ── ERROR ──────────────────────────────────────────────
    if (error) {
        return (
            <main style={{
                textAlign: 'center',
                padding: '100px 24px',
                fontFamily: 'system-ui, sans-serif',
            }}>
                <p style={{ color: '#A63D2F', marginBottom: '20px', fontSize: '14px' }}>
                    {error}
                </p>
                <button
                    onClick={() => navigate("/shop")}
                    style={{
                        background: '#111111',
                        color: '#F7F5F2',
                        border: 'none',
                        borderRadius: '2px',
                        padding: '12px 28px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        fontSize: '11px',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        fontFamily: 'system-ui, sans-serif',
                    }}
                >
                    Back to Shop
                </button>
            </main>
        );
    }

    // ── MAIN ───────────────────────────────────────────────
    return (
        <main style={{
            backgroundColor: '#F7F5F2',
            minHeight: '100vh',
            fontFamily: 'system-ui, -apple-system, sans-serif',
        }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '36px 24px' }}>

                {/* ── BACK BUTTON ──────────────────────── */}
                <button
                    onClick={() => navigate(-1)}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '10px',
                        fontWeight: '700',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        color: '#A89E92',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        marginBottom: '36px',
                        padding: 0,
                        fontFamily: 'system-ui, sans-serif',
                        transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#111111'}
                    onMouseLeave={e => e.currentTarget.style.color = '#A89E92'}
                >
                    ← Back
                </button>

                {/* ── PRODUCT LAYOUT ───────────────────── */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '64px',
                    alignItems: 'start',
                }}>

                    {/* LEFT — Image */}
                    <div style={{
                        width: '100%',
                        aspectRatio: '1 / 1',
                        overflow: 'hidden',
                        backgroundColor: '#EDEAE5',
                    }}>
                        <img
                            src={`http://localhost:3000${product.image_url}`}
                            alt={product.name}
                            onError={(e) =>
                                e.target.src = "https://placehold.co/600x600/F7F5F2/BBAEA0?text=LUXE"
                            }
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center top',
                                display: 'block',
                            }}
                        />
                    </div>

                    {/* RIGHT — Info */}
                    <div style={{ paddingTop: '4px' }}>

                        {/* Category label */}
                        {product.category && (
                            <p style={{
                                fontSize: '10px',
                                fontWeight: '700',
                                letterSpacing: '3px',
                                textTransform: 'uppercase',
                                color: '#A89E92',
                                marginBottom: '12px',
                            }}>
                                {product.category}
                            </p>
                        )}

                        {/* Product name */}
                        <h1 style={{
                            fontSize: '28px',
                            fontWeight: '700',
                            color: '#111111',
                            marginBottom: '16px',
                            lineHeight: 1.25,
                            letterSpacing: '-0.5px',
                        }}>
                            {product.name}
                        </h1>

                        {/* Price */}
                        <p style={{
                            fontSize: '20px',
                            fontWeight: '500',
                            color: '#111111',
                            marginBottom: '24px',
                            letterSpacing: '0.2px',
                        }}>
                            ${parseFloat(product.price).toFixed(2)}
                        </p>

                        {/* Description */}
                        {product.description && (
                            <p style={{
                                fontSize: '13px',
                                color: '#A89E92',
                                lineHeight: 1.8,
                                marginBottom: '32px',
                                fontWeight: '400',
                            }}>
                                {product.description}
                            </p>
                        )}

                        {/* Divider */}
                        <div style={{
                            height: '1px',
                            backgroundColor: '#E8E4DF',
                            marginBottom: '32px',
                        }} />

                        {/* ── SIZE SELECTOR ──────────────── */}
                        {product.sizes?.length > 0 && (
                            <div style={{ marginBottom: '28px' }}>
                                <p style={{
                                    fontSize: '10px',
                                    fontWeight: '700',
                                    letterSpacing: '2.5px',
                                    textTransform: 'uppercase',
                                    color: '#A89E92',
                                    marginBottom: '14px',
                                }}>
                                    Size
                                    {selectedSize && (
                                        <span style={{
                                            color: '#111111',
                                            marginLeft: '10px',
                                            letterSpacing: '1px',
                                        }}>
                                            — {selectedSize}
                                        </span>
                                    )}
                                </p>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            style={{
                                                minWidth: '46px',
                                                height: '46px',
                                                padding: '0 10px',
                                                borderRadius: '2px',
                                                border: selectedSize === size
                                                    ? '1.5px solid #111111'
                                                    : '1.5px solid #E8E4DF',
                                                backgroundColor: selectedSize === size
                                                    ? '#111111'
                                                    : '#ffffff',
                                                color: selectedSize === size
                                                    ? '#F7F5F2'
                                                    : '#A89E92',
                                                fontSize: '12px',
                                                fontWeight: '600',
                                                cursor: 'pointer',
                                                transition: 'all 0.15s',
                                                fontFamily: 'system-ui, sans-serif',
                                                letterSpacing: '0.5px',
                                            }}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ── COLOR SELECTOR ─────────────── */}
                        {product.colors?.length > 0 && (
                            <div style={{ marginBottom: '28px' }}>
                                <p style={{
                                    fontSize: '10px',
                                    fontWeight: '700',
                                    letterSpacing: '2.5px',
                                    textTransform: 'uppercase',
                                    color: '#A89E92',
                                    marginBottom: '14px',
                                }}>
                                    Color
                                    {selectedColor && (
                                        <span style={{
                                            color: '#111111',
                                            marginLeft: '10px',
                                            letterSpacing: '1px',
                                        }}>
                                            — {hexToName[selectedColor] || selectedColor}
                                        </span>
                                    )}
                                </p>
                                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                    {product.colors.map((hex) => (
                                        <button
                                            key={hex}
                                            onClick={() => setSelectedColor(hex)}
                                            title={hexToName[hex] || hex}
                                            style={{
                                                width: '28px',
                                                height: '28px',
                                                borderRadius: '50%',
                                                backgroundColor: hex,
                                                border: selectedColor === hex
                                                    ? '2.5px solid #111111'
                                                    : '1.5px solid #E8E4DF',
                                                cursor: 'pointer',
                                                transform: selectedColor === hex
                                                    ? 'scale(1.18)'
                                                    : 'scale(1)',
                                                transition: 'all 0.15s',
                                                outline: selectedColor === hex
                                                    ? '2px solid #F7F5F2'
                                                    : 'none',
                                                outlineOffset: '1px',
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ── QUANTITY ───────────────────── */}
                        <div style={{ marginBottom: '32px' }}>
                            <p style={{
                                fontSize: '10px',
                                fontWeight: '700',
                                letterSpacing: '2.5px',
                                textTransform: 'uppercase',
                                color: '#A89E92',
                                marginBottom: '14px',
                            }}>
                                Quantity
                            </p>
                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                border: '1.5px solid #E8E4DF',
                                borderRadius: '2px',
                                overflow: 'hidden',
                            }}>
                                <button
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    style={{
                                        width: '44px',
                                        height: '44px',
                                        border: 'none',
                                        borderRight: '1.5px solid #E8E4DF',
                                        backgroundColor: '#ffffff',
                                        fontSize: '18px',
                                        fontWeight: '300',
                                        color: '#111111',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        transition: 'background 0.15s',
                                        fontFamily: 'system-ui, sans-serif',
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F7F5F2'}
                                    onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ffffff'}
                                >
                                    −
                                </button>
                                <span style={{
                                    width: '52px',
                                    textAlign: 'center',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: '#111111',
                                    fontFamily: 'system-ui, sans-serif',
                                    letterSpacing: '0.5px',
                                }}>
                                    {quantity}
                                </span>
                                <button
                                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                                    style={{
                                        width: '44px',
                                        height: '44px',
                                        border: 'none',
                                        borderLeft: '1.5px solid #E8E4DF',
                                        backgroundColor: '#ffffff',
                                        fontSize: '18px',
                                        fontWeight: '300',
                                        color: '#111111',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        transition: 'background 0.15s',
                                        fontFamily: 'system-ui, sans-serif',
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F7F5F2'}
                                    onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ffffff'}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* ── ADD TO CART BUTTON ──────────── */}
                        <button
                            onClick={handleAddToCart}
                            disabled={!canAddToCart}
                            style={{
                                width: '100%',
                                padding: '17px 0',
                                borderRadius: '2px',
                                border: 'none',
                                backgroundColor: added
                                    ? '#4a7c59'
                                    : canAddToCart
                                        ? '#111111'
                                        : '#E8E4DF',
                                color: canAddToCart ? '#F7F5F2' : '#BBAEA0',
                                fontSize: '11px',
                                fontWeight: '700',
                                letterSpacing: '2.5px',
                                textTransform: 'uppercase',
                                cursor: canAddToCart ? 'pointer' : 'not-allowed',
                                transition: 'all 0.2s',
                                fontFamily: 'system-ui, sans-serif',
                            }}
                            onMouseEnter={e => {
                                if (canAddToCart && !added)
                                    e.currentTarget.style.backgroundColor = '#A63D2F';
                            }}
                            onMouseLeave={e => {
                                if (canAddToCart && !added)
                                    e.currentTarget.style.backgroundColor = '#111111';
                            }}
                        >
                            {added
                                ? '✓ Added to Cart'
                                : product.stock === 0
                                    ? 'Out of Stock'
                                    : canAddToCart
                                        ? `Add to Cart — $${(parseFloat(product.price) * quantity).toFixed(2)}`
                                        : 'Select size & color'}
                        </button>

                        {/* Hint text */}
                        {!canAddToCart && product.stock > 0 && (
                            <p style={{
                                fontSize: '11px',
                                color: '#BBAEA0',
                                marginTop: '10px',
                                textAlign: 'center',
                                letterSpacing: '0.3px',
                            }}>
                                Please select a size and color to continue
                            </p>
                        )}

                        {/* Stock indicator */}
                        {product.stock !== undefined && (
                            <p style={{
                                fontSize: '11px',
                                color: product.stock > 5
                                    ? '#A89E92'
                                    : product.stock > 0
                                        ? '#A63D2F'
                                        : '#A63D2F',
                                marginTop: '12px',
                                letterSpacing: '0.5px',
                            }}>
                                {product.stock > 5
                                    ? `${product.stock} in stock`
                                    : product.stock > 0
                                        ? `⚠ Only ${product.stock} left`
                                        : '✕ Out of stock'}
                            </p>
                        )}
                    </div>
                </div>

                {/* ── RELATED PRODUCTS ─────────────────── */}
                {related.length > 0 && (
                    <section style={{ marginTop: '80px' }}>
                        <div style={{
                            height: '1px',
                            backgroundColor: '#E8E4DF',
                            marginBottom: '48px',
                        }} />
                        <div style={{ marginBottom: '28px' }}>
                            <p style={{
                                fontSize: '10px',
                                fontWeight: '700',
                                letterSpacing: '3px',
                                textTransform: 'uppercase',
                                color: '#A63D2F',
                                marginBottom: '6px',
                            }}>
                                You May Also Like
                            </p>
                            <h2 style={{
                                fontSize: '24px',
                                fontWeight: '700',
                                color: '#111111',
                                letterSpacing: '-0.3px',
                            }}>
                                Related Items
                            </h2>
                        </div>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                            gap: '2px',
                        }}>
                            {related.map((p) => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </section>
                )}

            </div>
        </main>
    );
}
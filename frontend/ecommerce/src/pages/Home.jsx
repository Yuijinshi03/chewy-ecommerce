// frontend/ecommerce/src/pages/Home.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/products/ProductCard";

// ── Images ─────────────────────────────────────────────────
const HERO_IMAGE = "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1800&auto=format&fit=crop&q=85";
const MEN_IMAGE = "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800&auto=format&fit=crop&q=80";
const WOMEN_IMAGE = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80";
const KIDS_IMAGE = "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&auto=format&fit=crop&q=80";

// ── Feature cards data ─────────────────────────────────────
const FEATURES = [
    {
        label: "Free Shipping",
        desc: "On all orders over $50",
        icon: "→",
    },
    {
        label: "Easy Returns",
        desc: "30-day hassle-free returns",
        icon: "↩",
    },
    {
        label: "Secure Payment",
        desc: "Your data is always safe",
        icon: "◎",
    },
];

// ── Category shortcuts ─────────────────────────────────────
const SHORTCUTS = [
    { label: "Men", value: "men", image: MEN_IMAGE },
    { label: "Women", value: "women", image: WOMEN_IMAGE },
    { label: "Kids", value: "kids", image: KIDS_IMAGE },
];

export default function Home() {
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [loadingProds, setLoadingProds] = useState(true);
    const [hoveredCat, setHoveredCat] = useState(null);
    const [hoveredBtn, setHoveredBtn] = useState(null);

    // ── Fetch featured products (first 4) ──────────────────
    useEffect(() => {
        fetch("http://localhost:3000/api/products")
            .then(res => res.json())
            .then(data => {
                setProducts(Array.isArray(data) ? data.slice(0, 4) : []);
            })
            .catch(() => setProducts([]))
            .finally(() => setLoadingProds(false));
    }, []);

    return (
        <main style={{
            backgroundColor: '#F7F5F2',
            fontFamily: 'system-ui, -apple-system, sans-serif',
        }}>

            {/* ══════════════════════════════════════════
                SECTION 1 — HERO
            ══════════════════════════════════════════ */}
            <section style={{
                position: 'relative',
                height: 'calc(100vh - 68px)',
                overflow: 'hidden',
            }}>
                {/* Hero image */}
                <img
                    src={HERO_IMAGE}
                    alt="LUXE Fashion"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                        filter: 'brightness(0.75) saturate(0.9)',
                    }}
                />

                {/* Gradient — dark at bottom */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.65) 100%)',
                }} />

                {/* Hero content — bottom left */}
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '0 56px 60px',
                    zIndex: 2,
                }}>
                    {/* Eyebrow */}
                    <p style={{
                        fontSize: '10px',
                        fontWeight: '700',
                        letterSpacing: '3.5px',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: '16px',
                    }}>
                        New Season — 2026
                    </p>

                    {/* Big headline */}
                    <h1 style={{
                        fontSize: 'clamp(48px, 7vw, 88px)',
                        fontWeight: '800',
                        color: '#ffffff',
                        lineHeight: 1.0,
                        letterSpacing: '-3px',
                        marginBottom: '28px',
                        maxWidth: '700px',
                    }}>
                        Dress with<br />intention.
                    </h1>

                    {/* Buttons row */}
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>

                        {/* Primary CTA */}
                        <button
                            onClick={() => navigate("/shop")}
                            onMouseEnter={() => setHoveredBtn('shop')}
                            onMouseLeave={() => setHoveredBtn(null)}
                            style={{
                                padding: '14px 32px',
                                backgroundColor: hoveredBtn === 'shop' ? '#A63D2F' : '#ffffff',
                                color: hoveredBtn === 'shop' ? '#ffffff' : '#111111',
                                border: 'none',
                                borderRadius: '2px',
                                fontSize: '11px',
                                fontWeight: '700',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                fontFamily: 'system-ui, sans-serif',
                            }}
                        >
                            Shop Now
                        </button>

                        {/* Secondary CTA */}
                        <button
                            onClick={() => navigate("/shop")}
                            onMouseEnter={() => setHoveredBtn('explore')}
                            onMouseLeave={() => setHoveredBtn(null)}
                            style={{
                                padding: '14px 32px',
                                backgroundColor: 'transparent',
                                color: hoveredBtn === 'explore' ? '#ffffff' : 'rgba(255,255,255,0.75)',
                                border: '1px solid rgba(255,255,255,0.4)',
                                borderRadius: '2px',
                                fontSize: '11px',
                                fontWeight: '700',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                fontFamily: 'system-ui, sans-serif',
                            }}
                        >
                            Explore Collections
                        </button>
                    </div>

                    {/* Muted red accent line */}
                    <div style={{
                        width: '40px',
                        height: '2px',
                        backgroundColor: '#A63D2F',
                        marginTop: '36px',
                        borderRadius: '2px',
                    }} />
                </div>

                {/* Scroll hint — bottom right */}
                <div style={{
                    position: 'absolute',
                    bottom: '52px',
                    right: '56px',
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                }}>
                    <div style={{
                        width: '1px',
                        height: '48px',
                        backgroundColor: 'rgba(255,255,255,0.3)',
                    }} />
                    <p style={{
                        fontSize: '9px',
                        fontWeight: '600',
                        letterSpacing: '2.5px',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.4)',
                        writingMode: 'vertical-rl',
                    }}>
                        Scroll
                    </p>
                </div>
            </section>

            {/* ══════════════════════════════════════════
                SECTION 2 — CATEGORY SHORTCUTS
            ══════════════════════════════════════════ */}
            <section style={{
                padding: '80px 56px',
                maxWidth: '1280px',
                margin: '0 auto',
            }}>

                {/* Section label */}
                <div style={{ marginBottom: '36px' }}>
                    <p style={{
                        fontSize: '10px',
                        fontWeight: '700',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        color: '#A63D2F',
                        marginBottom: '8px',
                    }}>
                        Collections
                    </p>
                    <h2 style={{
                        fontSize: '28px',
                        fontWeight: '700',
                        color: '#111111',
                        letterSpacing: '-0.5px',
                    }}>
                        Shop by Category
                    </h2>
                </div>

                {/* 3 category banners */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '2px',   // ← tight Uniqlo gap
                }}>
                    {SHORTCUTS.map((cat) => (
                        <div
                            key={cat.value}
                            onClick={() => navigate(`/shop?category=${cat.value}`)}
                            onMouseEnter={() => setHoveredCat(cat.value)}
                            onMouseLeave={() => setHoveredCat(null)}
                            style={{
                                position: 'relative',
                                aspectRatio: '3 / 4',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                backgroundColor: '#EDEAE5',
                            }}
                        >
                            {/* Image */}
                            <img
                                src={cat.image}
                                alt={cat.label}
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    objectPosition: 'center top',
                                    filter: hoveredCat === cat.value
                                        ? 'brightness(0.72) saturate(0.9)'
                                        : 'brightness(0.82) saturate(0.95)',
                                    transform: hoveredCat === cat.value
                                        ? 'scale(1.04)'
                                        : 'scale(1)',
                                    transition: 'all 0.5s ease',
                                }}
                            />

                            {/* Bottom label */}
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                padding: '24px',
                                background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)',
                                zIndex: 1,
                            }}>
                                <h3 style={{
                                    fontSize: '22px',
                                    fontWeight: '700',
                                    color: '#ffffff',
                                    letterSpacing: '-0.5px',
                                    marginBottom: '4px',
                                }}>
                                    {cat.label}
                                </h3>

                                {/* Underline — expands on hover */}
                                <div style={{
                                    width: hoveredCat === cat.value ? '32px' : '16px',
                                    height: '1.5px',
                                    backgroundColor: '#ffffff',
                                    transition: 'width 0.3s ease',
                                }} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ══════════════════════════════════════════
                SECTION 3 — FEATURED PRODUCTS
            ══════════════════════════════════════════ */}
            <section style={{
                padding: '0 56px 80px',
                maxWidth: '1280px',
                margin: '0 auto',
            }}>

                {/* Section header */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    marginBottom: '28px',
                }}>
                    <div>
                        <p style={{
                            fontSize: '10px',
                            fontWeight: '700',
                            letterSpacing: '3px',
                            textTransform: 'uppercase',
                            color: '#A63D2F',
                            marginBottom: '8px',
                        }}>
                            Just Dropped
                        </p>
                        <h2 style={{
                            fontSize: '28px',
                            fontWeight: '700',
                            color: '#111111',
                            letterSpacing: '-0.5px',
                        }}>
                            New In
                        </h2>
                    </div>

                    {/* View all link */}
                    <button
                        onClick={() => navigate("/shop")}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '11px',
                            fontWeight: '700',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            color: '#A89E92',
                            fontFamily: 'system-ui, sans-serif',
                            borderBottom: '1px solid #A89E92',
                            paddingBottom: '2px',
                            transition: 'color 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = '#111111'}
                        onMouseLeave={e => e.currentTarget.style.color = '#A89E92'}
                    >
                        View All
                    </button>
                </div>

                {/* Divider */}
                <div style={{
                    height: '1px',
                    backgroundColor: '#E8E4DF',
                    marginBottom: '28px',
                }} />

                {/* Loading skeletons */}
                {loadingProds && (
                    <>
                        <style>{`
                            @keyframes shimmer {
                                0%   { background-position: 200% 0; }
                                100% { background-position: -200% 0; }
                            }
                        `}</style>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            gap: '2px',
                        }}>
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} style={{
                                    aspectRatio: '1/1',
                                    background: 'linear-gradient(90deg, #F0EDE8 25%, #E8E4DF 50%, #F0EDE8 75%)',
                                    backgroundSize: '200% 100%',
                                    animation: 'shimmer 1.5s infinite',
                                }} />
                            ))}
                        </div>
                    </>
                )}

                {/* Product grid */}
                {!loadingProds && products.length > 0 && (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '2px',   // ← tight Uniqlo grid
                    }}>
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}

                {/* Empty state */}
                {!loadingProds && products.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '60px 0' }}>
                        <p style={{ color: '#A89E92', fontSize: '13px' }}>
                            No products yet. Check back soon.
                        </p>
                    </div>
                )}
            </section>

            {/* ══════════════════════════════════════════
                SECTION 4 — FEATURE CARDS
            ══════════════════════════════════════════ */}
            <section style={{
                borderTop: '1px solid #E8E4DF',
                backgroundColor: '#ffffff',
            }}>
                <div style={{
                    maxWidth: '1280px',
                    margin: '0 auto',
                    padding: '64px 56px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '0',
                }}>
                    {FEATURES.map((feature, i) => (
                        <div
                            key={feature.label}
                            style={{
                                padding: '40px 48px',
                                borderRight: i < FEATURES.length - 1
                                    ? '1px solid #E8E4DF'
                                    : 'none',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '12px',
                            }}
                        >
                            {/* Icon */}
                            <span style={{
                                fontSize: '20px',
                                color: '#A63D2F',
                                fontWeight: '300',
                                lineHeight: 1,
                            }}>
                                {feature.icon}
                            </span>

                            {/* Label */}
                            <h3 style={{
                                fontSize: '14px',
                                fontWeight: '700',
                                color: '#111111',
                                letterSpacing: '0.2px',
                            }}>
                                {feature.label}
                            </h3>

                            {/* Description */}
                            <p style={{
                                fontSize: '12px',
                                color: '#A89E92',
                                lineHeight: 1.7,
                                fontWeight: '400',
                            }}>
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

        </main>
    );
}
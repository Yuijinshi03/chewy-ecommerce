// frontend/ecommerce/src/pages/Shop.jsx

import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/products/ProductCard";
import LoadingSkeleton from "../components/common/LoadingSkeleton";

const PANELS = [
    {
        id: "men",
        label: "Men",
        sub: "Sharp. Minimal. Intentional.",
        image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=900&auto=format&fit=crop&q=85",
    },
    {
        id: "women",
        label: "Women",
        sub: "Effortless. Elegant. Every day.",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=85",
    },
    {
        id: "kids",
        label: "Kids",
        sub: "Playful. Comfortable. Free.",
        image: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=900&auto=format&fit=crop&q=85",
    },
];

const HERO_IMAGES = {
    men: "https://images.unsplash.com/photo-1550246140-5119ae4790b8?w=1800&auto=format&fit=crop&q=85",
    women: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1800&auto=format&fit=crop&q=85",
    kids: "https://images.unsplash.com/photo-1543854589-fcc6e4d95f21?w=1800&auto=format&fit=crop&q=85",
};

const SIZES = ["XS", "S", "M", "L", "XL"];
const PRICE_RANGES = [
    { label: "Under $25", value: "under25" },
    { label: "$25 – $50", value: "25to50" },
    { label: "$50 – $100", value: "50to100" },
    { label: "$100 – $200", value: "100to200" },
    { label: "Over $200", value: "over200" },
];

// ── Color filter maps label → hex stored in DB ─────────────
const COLOR_FILTERS = [
    { label: "Black", value: "black", hex: "#111111" },
    { label: "White", value: "white", hex: "#FFFFFF" },
    { label: "Red", value: "red", hex: "#A63D2F" },
    { label: "Navy", value: "navy", hex: "#1A3A5C" },
    { label: "Brown", value: "brown", hex: "#4B3728" },
];

export default function Shop() {

    const [searchParams, setSearchParams] = useSearchParams();
    const selectedCategory = searchParams.get("category");

    const setSelectedCategory = (value) => {
        value === null ? setSearchParams({}) : setSearchParams({ category: value });
    };

    const [hoveredPanel, setHoveredPanel] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("default");
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [selectedPrice, setSelectedPrice] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);

    const { products, loading, error } = useProducts();

    const toggleSize = (size) =>
        setSelectedSizes(prev =>
            prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
        );

    const matchesPrice = (product) => {
        if (!selectedPrice) return true;
        const p = parseFloat(product.price);
        if (selectedPrice === "under25") return p < 25;
        if (selectedPrice === "25to50") return p >= 25 && p <= 50;
        if (selectedPrice === "50to100") return p >= 50 && p <= 100;
        if (selectedPrice === "100to200") return p >= 100 && p <= 200;
        if (selectedPrice === "over200") return p > 200;
        return true;
    };

    // ── Size filter: checks product's actual sizes array ───
    const matchesSize = (product) => {
        if (selectedSizes.length === 0) return true;
        return selectedSizes.some(s => product.sizes?.includes(s));
    };

    // ── Color filter: checks product's actual colors array ─
    const matchesColor = (product) => {
        if (!selectedColor) return true;
        const filterHex = COLOR_FILTERS.find(c => c.value === selectedColor)?.hex;
        return product.colors?.includes(filterHex);
    };

    const activeFilterCount =
        selectedSizes.length + (selectedPrice ? 1 : 0) + (selectedColor ? 1 : 0);

    const resetFilters = () => {
        setSelectedSizes([]);
        setSelectedPrice(null);
        setSelectedColor(null);
        setSearchTerm("");
        setSortOrder("default");
    };

    // ══════════════════════════════════════════════════════
    // VIEW 1 — FULL SCREEN PANELS
    // ══════════════════════════════════════════════════════
    if (selectedCategory === null) {
        return (
            <>
                <style>{`
                    * { box-sizing: border-box; margin: 0; padding: 0; }

                    .shop-panels {
                        display: flex;
                        height: calc(100vh - 68px);
                        width: 100%;
                        overflow: hidden;
                        font-family: system-ui, -apple-system, sans-serif;
                        background: #111;
                    }

                    .shop-panel {
                        position: relative;
                        flex: 1;
                        overflow: hidden;
                        cursor: pointer;
                    }

                    /* ── Image — NO scale, NO transform ever ── */
                    .shop-panel img {
                        position: absolute;
                        inset: 0;
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        object-position: center top;
                        filter: brightness(0.72) saturate(0.9);
                        transition: filter 0.5s ease;
                    }

                    /* ── Non-hovered panels blur when any panel is hovered ── */
                    .shop-panels.is-hovered .shop-panel:not(.active-panel) img {
                        filter: brightness(0.55) saturate(0.8) blur(4px);
                    }

                    /* ── Hovered panel — sharp and slightly brighter ── */
                    .shop-panel.active-panel img {
                        filter: brightness(0.82) saturate(1.0) !important;
                    }

                    /* Gradient overlay — always on */
                    .panel-overlay {
                        position: absolute;
                        inset: 0;
                        background: linear-gradient(
                            to bottom,
                            rgba(0,0,0,0.08) 0%,
                            rgba(0,0,0,0.15) 40%,
                            rgba(0,0,0,0.55) 100%
                        );
                        z-index: 1;
                    }

                    /* ── Center content — always visible ── */
                    .panel-center {
                        position: absolute;
                        inset: 0;
                        z-index: 2;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        gap: 12px;
                        padding: 24px;
                        text-align: center;
                    }

                    /* Category name — always visible */
                    .panel-title {
                        font-size: 52px;
                        font-weight: 800;
                        color: #ffffff;
                        line-height: 1;
                        letter-spacing: -2.5px;
                        font-family: system-ui, sans-serif;
                        margin: 0;
                    }

                    /* Subtitle — always visible, soft */
                    .panel-sub {
                        font-size: 11px;
                        color: rgba(255,255,255,0.5);
                        letter-spacing: 0.5px;
                        font-family: system-ui, sans-serif;
                        margin: 0;
                    }

                    /* Red accent line — grows on hover */
                    .panel-line {
                        width: 20px;
                        height: 2px;
                        background-color: #A63D2F;
                        border-radius: 2px;
                        transition: width 0.4s ease;
                    }
                    .shop-panel.active-panel .panel-line {
                        width: 44px;
                    }

                    /* CTA — fades in on hover */
                    .panel-cta {
                        opacity: 0;
                        transform: translateY(6px);
                        transition: opacity 0.3s ease, transform 0.3s ease;
                        display: inline-flex;
                        align-items: center;
                        gap: 8px;
                        background: #ffffff;
                        color: #111111;
                        font-size: 11px;
                        font-weight: 700;
                        letter-spacing: 2px;
                        text-transform: uppercase;
                        padding: 11px 22px;
                        border-radius: 2px;
                        font-family: system-ui, sans-serif;
                    }
                    .shop-panel.active-panel .panel-cta {
                        opacity: 1;
                        transform: translateY(0);
                    }

                    /* Thin divider between panels */
                    .shop-panel:not(:last-child)::after {
                        content: '';
                        position: absolute;
                        top: 10%;
                        right: 0;
                        width: 1px;
                        height: 80%;
                        background: rgba(255,255,255,0.12);
                        z-index: 3;
                    }

                    /* Mobile */
                    @media (max-width: 768px) {
                        .shop-panels { flex-direction: column; height: auto; }
                        .shop-panel  { height: 40vh; }
                        .panel-cta   { opacity: 1 !important; transform: none !important; }
                        .panel-title { font-size: 36px; letter-spacing: -1px; }
                    }
                `}</style>

                <div className={`shop-panels${hoveredPanel ? ' is-hovered' : ''}`}>
                    {PANELS.map((panel) => (
                        <div
                            key={panel.id}
                            className={`shop-panel${hoveredPanel === panel.id ? ' active-panel' : ''}`}
                            onClick={() => setSelectedCategory(panel.id)}
                            onMouseEnter={() => setHoveredPanel(panel.id)}
                            onMouseLeave={() => setHoveredPanel(null)}
                        >
                            <img src={panel.image} alt={panel.label} />
                            <div className="panel-overlay" />

                            {/* Top label — small LUXE / Women etc */}
                            <div style={{
                                position: 'absolute',
                                top: '28px',
                                left: '28px',
                                zIndex: 2,
                            }}>
                                <p style={{
                                    fontSize: '9px',
                                    fontWeight: '700',
                                    letterSpacing: '3px',
                                    textTransform: 'uppercase',
                                    color: 'rgba(255,255,255,0.35)',
                                    margin: 0,
                                    fontFamily: 'system-ui, sans-serif',
                                }}>
                                    LUXE / {panel.label}
                                </p>
                            </div>

                            {/* CENTER — label always visible, CTA fades in */}
                            <div className="panel-center">
                                <div className="panel-line" />
                                <h2 className="panel-title">{panel.label}</h2>
                                <p className="panel-sub">{panel.sub}</p>
                                <div className="panel-cta">
                                    Shop {panel.label} →
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </>
        );
    }

    // ══════════════════════════════════════════════════════
    // VIEW 2 — HERO + TABS + PRODUCT GRID
    // ══════════════════════════════════════════════════════

    let filteredProducts = products.filter(p => {
        const cat = p.category?.toLowerCase();
        if (selectedCategory === "men") return cat === "men" || cat === "unisex";
        if (selectedCategory === "women") return cat === "women" || cat === "unisex";
        if (selectedCategory === "kids") return cat === "kids";
        return true;
    });

    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    // ── All three filters now use real DB data ─────────────
    filteredProducts = filteredProducts.filter(matchesPrice);
    filteredProducts = filteredProducts.filter(matchesSize);
    filteredProducts = filteredProducts.filter(matchesColor);

    if (sortOrder === "asc") filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
    if (sortOrder === "desc") filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);

    const currentPanel = PANELS.find(p => p.id === selectedCategory);

    return (
        <>
            <style>{`
                * { box-sizing: border-box; }
                .tab-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    font-family: system-ui, -apple-system, sans-serif;
                    transition: color 0.2s;
                    padding: 0;
                }
                @media (max-width: 768px) {
                    .shop-hero-img { height: 60vh !important; }
                    .shop-sidebar  { display: none !important; }
                    .products-grid { grid-template-columns: repeat(2, 1fr) !important; }
                }
            `}</style>

            {/* ── HERO IMAGE ───────────────────────────── */}
            <div className="shop-hero-img" style={{
                position: 'relative',
                height: 'calc(100vh - 68px)',
                overflow: 'hidden',
            }}>
                <img
                    src={HERO_IMAGES[selectedCategory]}
                    alt={currentPanel?.label}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center top',
                        filter: 'brightness(0.82) saturate(0.95)',
                        display: 'block',
                    }}
                />
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '120px',
                    background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.18))',
                }} />
                <button
                    onClick={() => { setSelectedCategory(null); resetFilters(); }}
                    style={{
                        position: 'absolute',
                        top: '28px',
                        left: '36px',
                        zIndex: 3,
                        background: 'rgba(255,255,255,0.14)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.22)',
                        borderRadius: '2px',
                        padding: '9px 18px',
                        fontSize: '10px',
                        fontWeight: '700',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        color: 'white',
                        cursor: 'pointer',
                        fontFamily: 'system-ui, sans-serif',
                        transition: 'background 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.14)'}
                >
                    ← Collections
                </button>
                <div style={{
                    position: 'absolute',
                    bottom: '36px',
                    left: '36px',
                    zIndex: 2,
                }}>
                    <h1 style={{
                        fontSize: '72px',
                        fontWeight: '800',
                        color: '#ffffff',
                        lineHeight: 1,
                        letterSpacing: '-3px',
                        fontFamily: 'system-ui, sans-serif',
                        margin: 0,
                    }}>
                        {currentPanel?.label}
                    </h1>
                </div>
            </div>

            {/* ── TABS BAR — one clean block, no duplicate ── */}
            <div style={{
                backgroundColor: '#F7F5F2',
                borderBottom: '1px solid #E8E4DF',
                display: 'flex',
                justifyContent: 'center',
                gap: '64px',
                padding: '0',
            }}>
                {["Women", "Men", "Kids"].map(tab => {
                    const tabValue = tab.toLowerCase();
                    const isActive = selectedCategory === tabValue;
                    return (
                        <button
                            key={tab}
                            className="tab-btn"
                            onClick={() => { setSelectedCategory(tabValue); resetFilters(); }}
                            style={{
                                fontSize: '12px',
                                fontWeight: isActive ? '700' : '500',
                                letterSpacing: '2.5px',
                                textTransform: 'uppercase',
                                color: isActive ? '#111111' : '#A89E92',
                                padding: '20px 0',
                                borderBottom: isActive
                                    ? '2px solid #111111'
                                    : '2px solid transparent',
                                marginBottom: '-1px',
                            }}
                        >
                            {tab}
                        </button>
                    );
                })}
            </div>

            {/* ── PRODUCTS SECTION ─────────────────────── */}
            <div style={{
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '52px 24px',
                fontFamily: 'system-ui, sans-serif',
            }}>
                {/* Section header */}
                <div style={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    marginBottom: '36px',
                    flexWrap: 'wrap',
                    gap: '12px',
                }}>
                    <div>
                        <p style={{
                            fontSize: '10px',
                            fontWeight: '700',
                            letterSpacing: '3px',
                            textTransform: 'uppercase',
                            color: '#A63D2F',
                            marginBottom: '6px',
                        }}>
                            {currentPanel?.label}'s Edit
                        </p>
                        <h2 style={{
                            fontSize: '28px',
                            fontWeight: '800',
                            color: '#111111',
                            letterSpacing: '-0.5px',
                        }}>
                            {loading ? "Loading..." : `${filteredProducts.length} pieces`}
                        </h2>
                    </div>

                    {/* Search + sort */}
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        <div style={{ position: 'relative' }}>
                            <span style={{
                                position: 'absolute',
                                left: '12px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                fontSize: '12px',
                                color: '#A89E92',
                            }}>🔍</span>
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    border: '1px solid #E8E4DF',
                                    borderRadius: '2px',
                                    padding: '10px 16px 10px 34px',
                                    fontSize: '13px',
                                    outline: 'none',
                                    backgroundColor: '#ffffff',
                                    color: '#111111',
                                    width: '190px',
                                    fontFamily: 'system-ui, sans-serif',
                                }}
                            />
                        </div>
                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            style={{
                                border: '1px solid #E8E4DF',
                                borderRadius: '2px',
                                padding: '10px 16px',
                                fontSize: '13px',
                                outline: 'none',
                                backgroundColor: '#ffffff',
                                color: '#111111',
                                cursor: 'pointer',
                                fontFamily: 'system-ui, sans-serif',
                            }}
                        >
                            <option value="default">Sort by</option>
                            <option value="asc">Price: Low to High</option>
                            <option value="desc">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {/* Sidebar + Grid */}
                <div style={{ display: 'flex', gap: '25px', alignItems: 'flex-start' }}>

                    {/* ── FILTER SIDEBAR ──────────────────── */}
                    <aside className="shop-sidebar" style={{
                        width: '210px',
                        flexShrink: 0,
                        backgroundColor: '#ffffff',
                        border: '1px solid #E8E4DF',
                        padding: '24px',
                        position: 'sticky',
                        top: '88px',
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '24px',
                        }}>
                            <span style={{ fontSize: '13px', fontWeight: '700', color: '#111111' }}>
                                Filters
                            </span>
                            {activeFilterCount > 0 && (
                                <button onClick={resetFilters} style={{
                                    fontSize: '11px', fontWeight: '600',
                                    color: '#A63D2F', background: 'none',
                                    border: 'none', cursor: 'pointer', padding: 0,
                                }}>
                                    Clear ({activeFilterCount})
                                </button>
                            )}
                        </div>

                        {/* SIZE — now filters by product.sizes array */}
                        <div style={{ marginBottom: '28px' }}>
                            <p style={{
                                fontSize: '10px', fontWeight: '700', letterSpacing: '2px',
                                textTransform: 'uppercase', color: '#A89E92', marginBottom: '12px',
                            }}>Size</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {SIZES.map(size => (
                                    <button key={size} onClick={() => toggleSize(size)} style={{
                                        width: '38px', height: '38px', borderRadius: '2px',
                                        border: selectedSizes.includes(size) ? '2px solid #111111' : '1.5px solid #E8E4DF',
                                        backgroundColor: selectedSizes.includes(size) ? '#111111' : '#ffffff',
                                        color: selectedSizes.includes(size) ? '#ffffff' : '#A89E92',
                                        fontSize: '11px', fontWeight: '700',
                                        cursor: 'pointer', transition: 'all 0.15s',
                                        fontFamily: 'system-ui, sans-serif',
                                    }}>{size}</button>
                                ))}
                            </div>
                        </div>

                        {/* PRICE */}
                        <div style={{ marginBottom: '28px' }}>
                            <p style={{
                                fontSize: '10px', fontWeight: '700', letterSpacing: '2px',
                                textTransform: 'uppercase', color: '#A89E92', marginBottom: '12px',
                            }}>Price</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                {PRICE_RANGES.map(range => (
                                    <button key={range.value}
                                        onClick={() => setSelectedPrice(selectedPrice === range.value ? null : range.value)}
                                        style={{
                                            textAlign: 'left', padding: '8px 10px', borderRadius: '2px',
                                            border: 'none', cursor: 'pointer', fontSize: '12px',
                                            fontWeight: selectedPrice === range.value ? '700' : '500',
                                            backgroundColor: selectedPrice === range.value ? '#FDF0EE' : 'transparent',
                                            color: selectedPrice === range.value ? '#A63D2F' : '#A89E92',
                                            transition: 'all 0.15s',
                                            fontFamily: 'system-ui, sans-serif',
                                        }}>
                                        {selectedPrice === range.value ? '✓ ' : ''}{range.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* COLOR — now filters by product.colors hex array */}
                        <div>
                            <p style={{
                                fontSize: '10px', fontWeight: '700', letterSpacing: '2px',
                                textTransform: 'uppercase', color: '#A89E92', marginBottom: '12px',
                            }}>Color</p>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                {COLOR_FILTERS.map(color => (
                                    <button key={color.value}
                                        onClick={() => setSelectedColor(selectedColor === color.value ? null : color.value)}
                                        title={color.label}
                                        style={{
                                            width: '26px', height: '26px', borderRadius: '50%',
                                            backgroundColor: color.hex,
                                            border: selectedColor === color.value
                                                ? '2.5px solid #111111'
                                                : '1.5px solid #E8E4DF',
                                            cursor: 'pointer', transition: 'all 0.15s',
                                            transform: selectedColor === color.value ? 'scale(1.2)' : 'scale(1)',
                                            outline: selectedColor === color.value
                                                ? '2px solid #F7F5F2'
                                                : 'none',
                                            outlineOffset: '1px',
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* ── PRODUCT GRID ─────────────────────── */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                        {loading && (
                            <div className="products-grid" style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                                gap: '2px',
                            }}>
                                {Array.from({ length: 8 }).map((_, i) => <LoadingSkeleton key={i} />)}
                            </div>
                        )}

                        {error && (
                            <div style={{ textAlign: 'center', padding: '80px 0', color: '#A63D2F', fontSize: '14px' }}>
                                Error loading products: {error}
                            </div>
                        )}

                        {!loading && filteredProducts.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '80px 0' }}>
                                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                                <p style={{ color: '#A89E92', fontSize: '14px', marginBottom: '12px' }}>
                                    No products found.
                                </p>
                                <button onClick={resetFilters} style={{
                                    fontSize: '13px', fontWeight: '600', color: '#A63D2F',
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    textDecoration: 'underline',
                                }}>
                                    Clear all filters
                                </button>
                            </div>
                        )}

                        {!loading && filteredProducts.length > 0 && (
                            <div className="products-grid" style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                                gap: '2px',
                            }}>
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
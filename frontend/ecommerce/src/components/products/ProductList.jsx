// frontend/ecommerce/src/components/products/ProductList.jsx

import React, { useState } from "react";
import ProductCard from "./ProductCard";
import LoadingSkeleton from "../common/LoadingSkeleton";
import { useProducts } from "../../hooks/useProducts";

export default function ProductList() {
    const { products, loading, error } = useProducts();
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [sortOrder, setSortOrder] = useState("default");

    // ✨ LOADING STATE — show 8 skeleton cards
    if (loading) return (
        <div className="px-6 py-8">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900">All Products</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                    <LoadingSkeleton key={i} />
                ))}
            </div>
        </div>
    );

    // ERROR STATE
    if (error) return (
        <div className="flex justify-center items-center py-32">
            <p className="text-red-400 text-sm">Error: {error}</p>
        </div>
    );

    // EMPTY STATE
    if (!products.length) return (
        <div className="flex justify-center items-center py-32">
            <p className="text-gray-400 text-sm">No products available</p>
        </div>
    );

    // FILTER + SORT LOGIC (unchanged)
    let filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (categoryFilter !== "all") {
        filteredProducts = filteredProducts.filter(
            (product) => product.category === categoryFilter
        );
    }

    if (sortOrder === "asc") filteredProducts.sort((a, b) => a.price - b.price);
    else if (sortOrder === "desc") filteredProducts.sort((a, b) => b.price - a.price);

    const categories = ["all", ...new Set(products.map((p) => p.category).filter(Boolean))];

    // Shared style for selects
    const selectStyle = {
        border: '1px solid #E5E5E5',
        borderRadius: '10px',
        padding: '10px 16px',
        fontSize: '14px',
        outline: 'none',
        backgroundColor: '#fff',
        color: '#111111',
        cursor: 'pointer',
    };

    return (
        <div className="px-6 py-8">

            {/* SECTION HEADER */}
            <div className="flex items-end justify-between mb-8 pb-4 border-b border-gray-100">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">All Products</h2>
                    {/* ✨ Shows count of filtered results */}
                    <p className="text-sm text-gray-400 mt-1">{filteredProducts.length} items</p>
                </div>
            </div>

            {/* SEARCH + FILTERS ROW */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">

                {/* ✨ Search bar with icon */}
                <div className="relative w-full sm:w-72">
                    {/* Magnifying glass icon inside the input */}
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                        🔍
                    </span>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            ...selectStyle,
                            paddingLeft: '36px', // make room for the icon
                            width: '100%',
                        }}
                    />
                </div>

                {/* Category Filter */}
                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    style={selectStyle}
                >
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat === "all" ? "All Categories" : cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                    ))}
                </select>

                {/* Sort */}
                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    style={selectStyle}
                >
                    <option value="default">Sort by</option>
                    <option value="asc">Price: Low to High</option>
                    <option value="desc">Price: High to Low</option>
                </select>
            </div>

            {/* NO RESULTS */}
            {filteredProducts.length === 0 && (
                <div className="flex flex-col items-center py-24 gap-2">
                    <span className="text-3xl">🔍</span>
                    <p className="text-gray-400 text-sm">No products match your search.</p>
                    {/* ✨ Clear search button */}
                    <button
                        onClick={() => { setSearchTerm(""); setCategoryFilter("all"); }}
                        className="mt-2 text-sm font-semibold underline"
                        style={{ color: '#FF6B6B' }}
                    >
                        Clear filters
                    </button>
                </div>
            )}

            {/* PRODUCT GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
// frontend/ecommerce/src/components/common/Hero.jsx

import React, { useState } from "react";

export default function Hero() {

    // ✨ Tracks which category pill is selected
    const [activeTag, setActiveTag] = useState("New Arrivals");

    const tags = ["New Arrivals", "Men", "Women", "Kids"];

    return (
        <section className="bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">

                {/* LEFT SIDE — Text content */}
                <div className="flex-1 flex flex-col gap-6">

                    {/* ✨ Small label above heading */}
                    <span
                        className="text-xs font-bold uppercase tracking-widest w-fit px-3 py-1 rounded-full bg-gray-100"
                        style={{ color: '#FF6B6B' }}
                    >
                        Summer 2026 Collection
                    </span>

                    {/* Main heading — big and bold */}
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                        New Arrivals <br />
                        <span style={{ color: '#FF6B6B' }}>Are Here.</span>
                    </h1>

                    {/* Subtext */}
                    <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                        Discover the latest styles for Men, Women & Kids.
                        Fresh looks, everyday comfort.
                    </p>

                    {/* CTA BUTTONS */}
                    <div className="flex items-center gap-3 flex-wrap">

                        {/* Primary button — coral */}
                        <button
                            className="px-6 py-3 rounded-xl text-sm font-bold text-white transition-all duration-200 active:scale-95"
                            style={{ backgroundColor: '#FF6B6B' }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#111111'}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#FF6B6B'}
                        >
                            Shop Now →
                        </button>

                        {/* Secondary button — outlined */}
                        <button
                            className="px-6 py-3 rounded-xl text-sm font-bold border transition-all duration-200 active:scale-95"
                            style={{ borderColor: '#E5E5E5', color: '#111111' }}
                            onMouseEnter={e => {
                                e.currentTarget.style.borderColor = '#111111';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.borderColor = '#E5E5E5';
                            }}
                        >
                            View Lookbook
                        </button>
                    </div>

                    {/* ✨ CATEGORY PILLS */}
                    <div className="flex items-center gap-2 flex-wrap mt-2">
                        {tags.map((tag) => (
                            <button
                                key={tag}
                                onClick={() => setActiveTag(tag)}
                                className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border"
                                style={{
                                    backgroundColor: activeTag === tag ? '#111111' : '#ffffff',
                                    color: activeTag === tag ? '#ffffff' : '#6b7280',
                                    borderColor: activeTag === tag ? '#111111' : '#E5E5E5',
                                }}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>

                {/* RIGHT SIDE — Image */}
                <div className="flex-1 w-full">
                    <div className="relative rounded-3xl overflow-hidden bg-gray-100 h-96 md:h-480px">

                        {/* ✨ Placeholder image from Unsplash — fashion lifestyle */}
                        <img
                            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop"
                            alt="Fashion hero"
                            className="w-full h-full object-cover"
                        />

                        {/* ✨ Floating badge on the image */}
                        <div className="absolute bottom-5 left-5 bg-white rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3">
                            <span className="text-2xl">🔥</span>
                            <div>
                                <p className="text-xs font-bold text-gray-900">Trending Now</p>
                                <p className="text-xs text-gray-400">500+ new items this week</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
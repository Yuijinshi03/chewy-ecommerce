// frontend/ecommerce/src/pages/Contact.jsx

import React, { useState } from "react";

export default function Contact() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Later this will send to backend
        setSubmitted(true);
    };

    const inputStyle = {
        border: '1px solid #E5E5E5',
        borderRadius: '10px',
        padding: '12px 16px',
        fontSize: '14px',
        outline: 'none',
        backgroundColor: '#fff',
        color: '#111111',
        width: '100%',
    };

    return (
        <main className="max-w-xl mx-auto px-6 py-20">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Contact Us</h1>
            <p className="text-gray-400 mb-10">We'd love to hear from you.</p>

            {submitted ? (
                <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center">
                    <span className="text-4xl">✅</span>
                    <h2 className="font-bold text-gray-900 mt-4 mb-2">Message Sent!</h2>
                    <p className="text-gray-400 text-sm">We'll get back to you shortly.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Your name"
                        required
                        style={inputStyle}
                    />
                    <input
                        type="email"
                        placeholder="Your email"
                        required
                        style={inputStyle}
                    />
                    <textarea
                        placeholder="Your message"
                        rows={5}
                        required
                        style={{ ...inputStyle, resize: 'none' }}
                    />
                    <button
                        type="submit"
                        className="py-3 rounded-xl text-sm font-bold text-white transition-all duration-200 active:scale-95"
                        style={{ backgroundColor: '#111111' }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#FF6B6B'}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#111111'}
                    >
                        Send Message →
                    </button>
                </form>
            )}
        </main>
    );
}
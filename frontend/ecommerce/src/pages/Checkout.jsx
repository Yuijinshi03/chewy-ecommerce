// frontend/ecommerce/src/pages/Checkout.jsx

import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/CartContext";

const TAX_RATE = 0.12;

export default function Checkout() {
    const { cartItems } = useCart();
    const navigate = useNavigate();

    const subtotal = cartItems.reduce(
        (sum, item) => sum + parseFloat(item.price) * item.quantity, 0
    );
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    return (
        <main style={{
            maxWidth: '600px',
            margin: '0 auto',
            padding: '40px 24px',
        }}>
            <h1 style={{
                fontSize: '28px',
                fontWeight: '800',
                color: '#111111',
                marginBottom: '8px',
            }}>
                Checkout
            </h1>
            <p style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '32px' }}>
                Coming soon — payment integration will go here
            </p>

            {/* Order summary preview */}
            <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #F0F0F0',
                padding: '24px',
                marginBottom: '20px',
            }}>
                <h2 style={{ fontSize: '15px', fontWeight: '700', color: '#111111', marginBottom: '16px' }}>
                    Order Summary
                </h2>
                {cartItems.map(item => (
                    <div key={item.id} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '10px',
                    }}>
                        <span style={{ fontSize: '13px', color: '#6b7280' }}>
                            {item.name} × {item.quantity}
                        </span>
                        <span style={{ fontSize: '13px', fontWeight: '600', color: '#111111' }}>
                            ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                        </span>
                    </div>
                ))}
                <div style={{ height: '1px', backgroundColor: '#F0F0F0', margin: '16px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '13px', color: '#9ca3af' }}>Tax (12%)</span>
                    <span style={{ fontSize: '13px', color: '#111111', fontWeight: '600' }}>${tax.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '15px', fontWeight: '700', color: '#111111' }}>Total</span>
                    <span style={{ fontSize: '18px', fontWeight: '800', color: '#111111' }}>${total.toFixed(2)}</span>
                </div>
            </div>

            <button
                onClick={() => navigate("/cart")}
                style={{
                    width: '100%',
                    padding: '15px',
                    borderRadius: '14px',
                    border: '1.5px solid #E5E5E5',
                    backgroundColor: '#ffffff',
                    color: '#111111',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                }}
            >
                ← Back to Cart
            </button>
        </main>
    );
}
// frontend/ecommerce/src/pages/Login.jsx

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext";

const API_BASE = "http://localhost:3000/api";

// ── Clean editorial fashion image — different from Register ──
const FASHION_IMAGE = "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900&auto=format&fit=crop&q=80";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [focused, setFocused] = useState("");

    const handleChange = (e) => {
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.email || !form.password) {
            setError("Please fill in all fields.");
            return;
        }
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Login failed.");
            login(data.user, data.token);
            navigate("/");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            backgroundColor: '#F7F5F2',
            fontFamily: 'system-ui, -apple-system, sans-serif',
        }}>

            {/* ── LEFT PANEL — Fashion Image ───────────────── */}
            <div style={{
                flex: '0 0 45%',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '48px',
            }}>

                {/* Background image */}
                <img
                    src={FASHION_IMAGE}
                    alt="LUXE Fashion"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                    }}
                />

                {/* Dark overlay */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(160deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.7) 100%)',
                }} />

                {/* Top — LUXE logo */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h1 style={{
                        fontSize: '22px',
                        fontWeight: '800',
                        color: '#ffffff',
                        letterSpacing: '5px',
                        textTransform: 'uppercase',
                        margin: 0,
                    }}>
                        LUXE
                    </h1>
                    <p style={{
                        fontSize: '9px',
                        color: 'rgba(255,255,255,0.6)',
                        letterSpacing: '2.5px',
                        textTransform: 'uppercase',
                        margin: '5px 0 0',
                    }}>
                        Fashion Store
                    </p>
                </div>

                {/* Bottom — editorial text */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <p style={{
                        fontSize: '11px',
                        fontWeight: '600',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.55)',
                        marginBottom: '16px',
                    }}>
                        New Season
                    </p>
                    <h2 style={{
                        fontSize: '42px',
                        fontWeight: '800',
                        color: '#ffffff',
                        lineHeight: 1.1,
                        margin: '0 0 16px',
                        letterSpacing: '-1px',
                    }}>
                        Dress with<br />intention.
                    </h2>
                    <p style={{
                        fontSize: '13px',
                        color: 'rgba(255,255,255,0.6)',
                        lineHeight: 1.7,
                        maxWidth: '320px',
                        margin: 0,
                    }}>
                        Curated styles for every body, every mood, every moment.
                    </p>
                    <div style={{
                        width: '40px',
                        height: '2px',
                        backgroundColor: '#A63D2F',
                        marginTop: '28px',
                    }} />
                </div>
            </div>

            {/* ── RIGHT PANEL — Form ──────────────────────── */}
            <div style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '64px 40px',
                backgroundColor: '#F7F5F2',
            }}>
                <div style={{ width: '100%', maxWidth: '400px' }}>

                    {/* Heading */}
                    <div style={{ marginBottom: '40px' }}>
                        {/* ✅ FIX: eyebrow is warm grey, NOT muted red */}
                        <p style={{
                            fontSize: '10px',
                            fontWeight: '700',
                            letterSpacing: '3px',
                            textTransform: 'uppercase',
                            color: '#A89E92',
                            marginBottom: '10px',
                        }}>
                            Welcome back
                        </p>

                        <h2 style={{
                            fontSize: '30px',
                            fontWeight: '800',
                            color: '#111111',
                            marginBottom: '8px',
                            letterSpacing: '-0.5px',
                        }}>
                            Sign in to LUXE
                        </h2>

                        <p style={{
                            fontSize: '13px',
                            color: '#A89E92',
                            margin: 0,
                        }}>
                            Enter your details to continue.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} noValidate>

                        {/* Email */}
                        <div style={{ marginBottom: '24px' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '10px',
                                fontWeight: '700',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                color: '#A89E92',
                                marginBottom: '8px',
                            }}>
                                Email Address
                            </label>
                            <input
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                onFocus={() => setFocused('email')}
                                onBlur={() => setFocused('')}
                                placeholder="you@example.com"
                                style={{
                                    width: '100%',
                                    padding: '12px 14px',
                                    border: `1px solid ${focused === 'email' ? '#111111' : '#E8E4DF'}`,
                                    borderRadius: '2px',
                                    backgroundColor: '#FFFFFF',
                                    fontSize: '14px',
                                    color: '#111111',
                                    outline: 'none',
                                    transition: 'border 0.2s ease',
                                    boxSizing: 'border-box',
                                }}
                            />
                        </div>

                        {/* Password */}
                        <div style={{ marginBottom: '8px' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '10px',
                                fontWeight: '700',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                color: '#A89E92',
                                marginBottom: '8px',
                            }}>
                                Password
                            </label>
                            <input
                                name="password"
                                type="password"
                                value={form.password}
                                onChange={handleChange}
                                onFocus={() => setFocused('password')}
                                onBlur={() => setFocused('')}
                                placeholder="••••••••"
                                style={{
                                    width: '100%',
                                    padding: '12px 14px',
                                    border: `1px solid ${focused === 'password' ? '#111111' : '#E8E4DF'}`,
                                    borderRadius: '2px',
                                    backgroundColor: '#FFFFFF',
                                    fontSize: '14px',
                                    color: '#111111',
                                    outline: 'none',
                                    transition: 'border 0.2s ease',
                                    boxSizing: 'border-box',
                                }}
                            />
                        </div>

                        {/* ✅ NEW: Forgot password — subtle editorial link */}
                        <div style={{ textAlign: 'right', marginBottom: '8px' }}>
                            <span style={{
                                fontSize: '10px',
                                fontWeight: '700',
                                letterSpacing: '1.5px',
                                textTransform: 'uppercase',
                                color: '#A89E92',
                                cursor: 'pointer',
                            }}>
                                Forgot password?
                            </span>
                        </div>

                        {/* Error */}
                        {error && (
                            <p style={{
                                fontSize: '12px',
                                color: '#A63D2F',
                                marginTop: '10px',
                                marginBottom: '0',
                            }}>
                                {error}
                            </p>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                marginTop: '28px',
                                padding: '14px 0',
                                backgroundColor: loading ? '#BBAEA0' : '#111111',
                                color: '#F7F5F2',
                                border: 'none',
                                borderRadius: '2px',
                                fontSize: '11px',
                                fontWeight: '700',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                transition: 'background-color 0.25s ease',
                            }}
                            onMouseEnter={e => {
                                if (!loading) e.currentTarget.style.backgroundColor = '#A63D2F';
                            }}
                            onMouseLeave={e => {
                                if (!loading) e.currentTarget.style.backgroundColor = '#111111';
                            }}
                            onMouseDown={e => {
                                if (!loading) e.currentTarget.style.transform = 'scale(0.98)';
                            }}
                            onMouseUp={e => {
                                if (!loading) e.currentTarget.style.transform = 'scale(1)';
                            }}
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>

                    </form>

                    {/* Footer */}
                    <p style={{
                        textAlign: 'center',
                        fontSize: '12px',
                        color: '#A89E92',
                        marginTop: '32px',
                    }}>
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            style={{
                                color: '#111111',
                                fontWeight: '700',
                                textDecoration: 'none',
                                borderBottom: '1px solid #111111',
                            }}
                        >
                            Create one
                        </Link>
                    </p>

                </div>
            </div>

        </div>
    );
}
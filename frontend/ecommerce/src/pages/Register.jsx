// frontend/ecommerce/src/pages/Register.jsx

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext";

const API_BASE = "http://localhost:3000/api";

// ── Street style editorial — different from Login ──
const STREET_IMAGE = "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&auto=format&fit=crop&q=80";

export default function Register() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirm: "",
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [focused, setFocused] = useState("");

    // ── Validation ─────────────────────────────────────────
    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = "Name is required.";
        if (!form.email.trim()) e.email = "Email is required.";
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email.";
        if (!form.password) e.password = "Password is required.";
        else if (form.password.length < 6) e.password = "At least 6 characters.";
        if (form.password !== form.confirm) e.confirm = "Passwords don't match.";
        return e;
    };

    const handleChange = (e) => {
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
        setErrors((er) => ({ ...er, [e.target.name]: "" }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const v = validate();
        if (Object.keys(v).length) { setErrors(v); return; }
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    password: form.password,
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Registration failed.");
            login(data.user, data.token);
            navigate("/");
        } catch (err) {
            setErrors({ general: err.message });
        } finally {
            setLoading(false);
        }
    };

    // ── Reusable input style ───────────────────────────────
    const inputStyle = (name) => ({
        width: '100%',
        padding: '12px 14px',
        border: `1px solid ${errors[name] ? '#A63D2F' : focused === name ? '#111111' : '#E8E4DF'}`,
        borderRadius: '2px',
        backgroundColor: '#FFFFFF',
        fontSize: '14px',
        color: '#111111',
        outline: 'none',
        transition: 'border 0.2s ease',
        boxSizing: 'border-box',
    });

    const labelStyle = {
        display: 'block',
        fontSize: '10px',
        fontWeight: '700',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        color: '#A89E92',
        marginBottom: '8px',
    };

    const fieldWrap = (extraMargin = '24px') => ({
        marginBottom: extraMargin,
    });

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            backgroundColor: '#F7F5F2',
            fontFamily: 'system-ui, -apple-system, sans-serif',
        }}>

            {/* ── LEFT PANEL — Form ───────────────────────── */}
            <div style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '64px 40px',
                backgroundColor: '#F7F5F2',
                overflowY: 'auto',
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
                            Join LUXE
                        </p>

                        <h2 style={{
                            fontSize: '30px',
                            fontWeight: '800',
                            color: '#111111',
                            marginBottom: '8px',
                            letterSpacing: '-0.5px',
                        }}>
                            Create your account
                        </h2>

                        <p style={{
                            fontSize: '13px',
                            color: '#A89E92',
                            margin: 0,
                        }}>
                            It only takes a moment.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} noValidate>

                        {/* Full Name */}
                        <div style={fieldWrap()}>
                            <label style={labelStyle}>Full Name</label>
                            <input
                                name="name"
                                type="text"
                                value={form.name}
                                onChange={handleChange}
                                onFocus={() => setFocused('name')}
                                onBlur={() => setFocused('')}
                                placeholder="Juan Dela Cruz"
                                style={inputStyle('name')}
                            />
                            {errors.name && (
                                <p style={{ fontSize: '11px', color: '#A63D2F', marginTop: '6px' }}>
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div style={fieldWrap()}>
                            <label style={labelStyle}>Email Address</label>
                            <input
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                onFocus={() => setFocused('email')}
                                onBlur={() => setFocused('')}
                                placeholder="you@example.com"
                                style={inputStyle('email')}
                            />
                            {errors.email && (
                                <p style={{ fontSize: '11px', color: '#A63D2F', marginTop: '6px' }}>
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div style={fieldWrap()}>
                            <label style={labelStyle}>Password</label>
                            <input
                                name="password"
                                type="password"
                                value={form.password}
                                onChange={handleChange}
                                onFocus={() => setFocused('password')}
                                onBlur={() => setFocused('')}
                                placeholder="Min. 6 characters"
                                style={inputStyle('password')}
                            />
                            {errors.password && (
                                <p style={{ fontSize: '11px', color: '#A63D2F', marginTop: '6px' }}>
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div style={fieldWrap('16px')}>
                            <label style={labelStyle}>Confirm Password</label>
                            <input
                                name="confirm"
                                type="password"
                                value={form.confirm}
                                onChange={handleChange}
                                onFocus={() => setFocused('confirm')}
                                onBlur={() => setFocused('')}
                                placeholder="••••••••"
                                style={inputStyle('confirm')}
                            />
                            {errors.confirm && (
                                <p style={{ fontSize: '11px', color: '#A63D2F', marginTop: '6px' }}>
                                    {errors.confirm}
                                </p>
                            )}
                        </div>

                        {/* General error */}
                        {errors.general && (
                            <p style={{ fontSize: '12px', color: '#A63D2F', marginTop: '10px' }}>
                                {errors.general}
                            </p>
                        )}

                        {/* ✅ FIX: Submit now has hover effect, matching Login */}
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
                            {loading ? "Creating account..." : "Create Account"}
                        </button>

                    </form>

                    {/* Footer */}
                    <p style={{
                        textAlign: 'center',
                        fontSize: '12px',
                        color: '#A89E92',
                        marginTop: '32px',
                    }}>
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            style={{
                                color: '#111111',
                                fontWeight: '700',
                                textDecoration: 'none',
                                borderBottom: '1px solid #111111',
                            }}
                        >
                            Sign in
                        </Link>
                    </p>

                </div>
            </div>

            {/* ── RIGHT PANEL — Fashion Image ─────────────── */}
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
                    src={STREET_IMAGE}
                    alt="LUXE Street Style"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center top',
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
                        Walk your way
                    </p>
                    <h2 style={{
                        fontSize: '42px',
                        fontWeight: '800',
                        color: '#ffffff',
                        lineHeight: 1.1,
                        margin: '0 0 16px',
                        letterSpacing: '-1px',
                    }}>
                        Your style,<br />your story.
                    </h2>
                    <p style={{
                        fontSize: '13px',
                        color: 'rgba(255,255,255,0.6)',
                        lineHeight: 1.7,
                        maxWidth: '300px',
                        margin: 0,
                    }}>
                        Join thousands who dress with intention every single day.
                    </p>
                    <div style={{
                        width: '40px',
                        height: '2px',
                        backgroundColor: '#A63D2F',
                        marginTop: '28px',
                    }} />
                </div>

            </div>

        </div>
    );
}
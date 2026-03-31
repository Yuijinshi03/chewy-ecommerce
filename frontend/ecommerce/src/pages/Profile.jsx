import { useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext";

const TABS = [
    { id: "profile", label: "Profile" },
    { id: "orders", label: "Orders" },
    { id: "security", label: "Security" },
];

export default function Profile() {
    const { user, logout, updateUser } = useAuth();
    const navigate = useNavigate();

    const [tab, setTab] = useState("profile");
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });
    const [saving, setSaving] = useState(false);
    const [saveMsg, setSaveMsg] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        setForm({ name: user?.name || "", email: user?.email || "" });
    }, [user]);

    const initials = useMemo(() => {
        const n = user?.name?.trim();
        if (!n) return "?";
        return n.split(/\s+/).map(p => p[0]).filter(Boolean).join("").toUpperCase().slice(0, 2);
    }, [user?.name]);

    const handleLogout = async () => {
        try { await Promise.resolve(logout()); } finally { navigate("/"); }
    };

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setError(""); setSaveMsg("");
    };

    const handleSave = async () => {
        const name = form.name.trim();
        const email = form.email.trim();
        if (!name || !email) { setError("Name and email are required."); return; }
        setSaving(true); setError(""); setSaveMsg("");
        try {
            await Promise.resolve(updateUser({ name, email }));
            setSaveMsg("Profile updated successfully.");
            setEditing(false);
        } catch {
            setError("Update failed. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen" style={{ background: "#F7F5F2", fontFamily: "system-ui, -apple-system, sans-serif" }}>

            {/* ── Main layout ── */}
            <div className="max-w-5xl mx-auto px-12 py-14 flex gap-16 items-start">

                {/* ── Sidebar ── */}
                <aside className="w-48">

                    {/* Avatar block */}
                    <div className="flex items-center gap-3 mb-5">
                        <div
                            className="w-12 h-12 rounded-full flex items-center"
                            style={{ background: "#111111", color: "#F7F5F2", fontSize: 17, letterSpacing: "0.05em" }}
                        >
                            {initials}
                        </div>
                        <div>
                            <p className="text-sm font-medium leading-snug" style={{ color: "#111111" }}>
                                {user?.name || "Guest"}
                            </p>
                            <p style={{ fontSize: 11, color: "#BBAEA0" }}>{user?.email || "No email"}</p>
                        </div>
                    </div>

                    <Divider />

                    {/* Tab nav */}
                    <nav className="flex flex-col">
                        {TABS.map(item => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setTab(item.id)}
                                className="flex items-center justify-between px-4 py-2.5 text-left transition-colors"
                                style={{
                                    background: "none",
                                    border: "none",
                                    borderLeft: tab === item.id ? "2px solid #111111" : "2px solid transparent",
                                    cursor: "pointer",
                                }}
                            >
                                <span style={{
                                    fontSize: 13,
                                    color: tab === item.id ? "#111111" : "#A89E92",
                                    fontWeight: tab === item.id ? 500 : 400,
                                    letterSpacing: "0.02em",
                                }}>
                                    {item.label}
                                </span>
                                {tab === item.id && (
                                    <span className="w-1 h-1 rounded-full" style={{ background: "#111111" }} />
                                )}
                            </button>
                        ))}
                    </nav>

                    <Divider />

                    {/* Logout */}
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full text-left transition-colors"
                        style={{
                            background: "none", border: "none", cursor: "pointer",
                            fontSize: 12, color: "#BBAEA0", letterSpacing: "0.02em",
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = "#111111"}
                        onMouseLeave={e => e.currentTarget.style.color = "#BBAEA0"}
                    >
                        Sign out →
                    </button>

                    <div className="mt-4">
                        <Link
                            to="/shop"
                            style={{ fontSize: 12, color: "#BBAEA0", textDecoration: "none", letterSpacing: "0.02em" }}
                            onMouseEnter={e => e.currentTarget.style.color = "#111111"}
                            onMouseLeave={e => e.currentTarget.style.color = "#BBAEA0"}
                        >
                            ← Continue shopping
                        </Link>
                    </div>
                </aside>

                {/* ── Content ── */}
                <section className="flex-1 min-w-0">
                    {tab === "profile" && (
                        <ProfileTab
                            form={form} user={user} editing={editing}
                            saving={saving} error={error} saveMsg={saveMsg}
                            onChange={handleChange}
                            onEdit={() => { setEditing(true); setSaveMsg(""); setError(""); }}
                            onSave={handleSave}
                            onCancel={() => {
                                setEditing(false);
                                setForm({ name: user?.name || "", email: user?.email || "" });
                                setError(""); setSaveMsg("");
                            }}
                        />
                    )}
                    {tab === "orders" && <OrdersTab />}
                    {tab === "security" && <SecurityTab />}
                </section>
            </div>
        </div>
    );
}

/* ─────────────── Profile Tab ─────────────── */
function ProfileTab({ form, user, editing, saving, error, saveMsg, onChange, onEdit, onSave, onCancel }) {
    return (
        <Panel>
            <PanelHeader eyebrow="Account" title="Personal Information">
                {!editing && <OutlineBtn onClick={onEdit}>Edit</OutlineBtn>}
            </PanelHeader>

            <div className="flex flex-col">
                <FieldRow label="Full Name">
                    {editing
                        ? <FlatInput name="name" value={form.name} onChange={onChange} autoFocus />
                        : <FieldVal>{user?.name || "—"}</FieldVal>}
                </FieldRow>
                <FieldRow label="Email Address">
                    {editing
                        ? <FlatInput name="email" type="email" value={form.email} onChange={onChange} />
                        : <FieldVal>{user?.email || "—"}</FieldVal>}
                </FieldRow>
                <FieldRow label="Member Since">
                    <FieldVal>
                        {user?.created_at
                            ? new Date(user.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long" })
                            : "—"}
                    </FieldVal>
                </FieldRow>
                <FieldRow label="Account Type" last>
                    <span className="inline-block font-bold" style={{
                        fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase",
                        color: "#A89E92", border: "1px solid #E8E4DF", padding: "4px 10px", background: "#F7F5F2",
                    }}>
                        {user?.role || "customer"}
                    </span>
                </FieldRow>
            </div>

            {error && <p style={{ fontSize: 12, color: "#A63D2F", marginTop: 20 }}>{error}</p>}
            {saveMsg && <p style={{ fontSize: 12, color: "#3a7d44", marginTop: 20 }}>{saveMsg}</p>}

            {editing && (
                <Actions>
                    <OutlineBtn onClick={onCancel}>Cancel</OutlineBtn>
                    <SolidBtn onClick={onSave} disabled={saving}>
                        {saving ? "Saving..." : "Save changes"}
                    </SolidBtn>
                </Actions>
            )}
        </Panel>
    );
}

/* ─────────────── Orders Tab ─────────────── */
function OrdersTab() {
    return (
        <Panel>
            <PanelHeader eyebrow="Account" title="Order History" />
            <div className="flex flex-col items-center py-16 gap-4">
                <div className="w-16 h-16 flex items-center justify-center" style={{ border: "1px solid #E8E4DF", background: "#F7F5F2" }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#BBAEA0" strokeWidth="1.2">
                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                </div>
                <p style={{ fontFamily: "Georgia, serif", fontSize: 20, color: "#111111" }}>No orders yet</p>
                <p style={{ fontSize: 13, color: "#A89E92" }}>Your completed orders will appear here.</p>
                <Link
                    to="/shop"
                    style={{
                        fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#111111",
                        textDecoration: "none", borderBottom: "1px solid #111111", paddingBottom: 3, fontWeight: 500, marginTop: 8
                    }}
                >
                    Browse the edit →
                </Link>
            </div>
        </Panel>
    );
}

/* ─────────────── Security Tab ─────────────── */
function SecurityTab() {
    const [form, setForm] = useState({ current: "", next: "", confirm: "" });
    const [msg, setMsg] = useState("");
    const [isError, setIsError] = useState(false);

    const handleSubmit = () => {
        if (!form.current || !form.next || !form.confirm) { setMsg("All fields are required."); setIsError(true); return; }
        if (form.next.length < 6) { setMsg("New password must be at least 6 characters."); setIsError(true); return; }
        if (form.next !== form.confirm) { setMsg("Passwords don't match."); setIsError(true); return; }
        setMsg("Password updated. Connect this to your password API."); setIsError(false);
        setForm({ current: "", next: "", confirm: "" });
    };

    const fields = [
        { label: "Current password", name: "current", placeholder: "Enter current password" },
        { label: "New password", name: "next", placeholder: "Min. 6 characters" },
        { label: "Confirm new password", name: "confirm", placeholder: "Re-enter new password" },
    ];

    return (
        <Panel>
            <PanelHeader eyebrow="Account" title="Security" />

            <div className="flex flex-col">
                {fields.map(({ label, name, placeholder }, i) => (
                    <FieldRow key={name} label={label} last={i === fields.length - 1}>
                        <FlatInput
                            type="password"
                            name={name}
                            value={form[name]}
                            placeholder={placeholder}
                            onChange={e => { setForm(prev => ({ ...prev, [name]: e.target.value })); setMsg(""); }}
                        />
                    </FieldRow>
                ))}
            </div>

            {msg && <p style={{ fontSize: 12, color: isError ? "#A63D2F" : "#3a7d44", marginTop: 20 }}>{msg}</p>}

            <Actions>
                <SolidBtn onClick={handleSubmit}>Update password</SolidBtn>
            </Actions>

            <div className="flex gap-2.5 items-start mt-6 p-4" style={{ background: "#F7F5F2", border: "1px solid #E8E4DF" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#BBAEA0" strokeWidth="1.5" style={{ flexShrink: 0, marginTop: 1 }}>
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <p style={{ fontSize: 12, color: "#A89E92", lineHeight: 1.6 }}>
                    Use a strong, unique password. We recommend at least 8 characters with a mix of letters and numbers.
                </p>
            </div>
        </Panel>
    );
}

/* ─────────────── Shared micro-components ─────────────── */

function Panel({ children }) {
    return (
        <div className="p-10" style={{ background: "#FFFFFF", border: "1px solid #E8E4DF" }}>
            {children}
        </div>
    );
}

function PanelHeader({ eyebrow, title, children }) {
    return (
        <div className="flex justify-between items-end mb-8 pb-6" style={{ borderBottom: "1px solid #E8E4DF" }}>
            <div>
                <p className="font-bold mb-2" style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "#BBAEA0" }}>
                    {eyebrow}
                </p>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 400, color: "#111111", letterSpacing: "0.01em" }}>
                    {title}
                </h2>
            </div>
            {children}
        </div>
    );
}

function FieldRow({ label, children, last }) {
    return (
        <div className="flex items-center gap-8 py-4" style={{ borderBottom: last ? "none" : "1px solid #E8E4DF" }}>
            <span style={{
                fontSize: 10, color: "#BBAEA0", letterSpacing: "0.12em",
                textTransform: "uppercase", minWidth: 140,
            }}>
                {label}
            </span>
            <div className="flex-1">{children}</div>
        </div>
    );
}

function FieldVal({ children }) {
    return <span style={{ fontSize: 14, color: "#111111" }}>{children}</span>;
}

function FlatInput({ ...props }) {
    return (
        <input
            {...props}
            style={{
                width: "100%", border: "none", borderBottom: "1px solid #111111",
                background: "transparent", padding: "4px 0", fontSize: 14,
                color: "#111111", fontFamily: "inherit", outline: "none",
            }}
            onFocus={e => e.currentTarget.style.borderBottomColor = "#A63D2F"}
            onBlur={e => e.currentTarget.style.borderBottomColor = "#111111"}
        />
    );
}

function Actions({ children }) {
    return (
        <div className="flex gap-3 mt-8 pt-6 justify-end" style={{ borderTop: "1px solid #E8E4DF" }}>
            {children}
        </div>
    );
}

function OutlineBtn({ onClick, children }) {
    return (
        <button type="button" onClick={onClick}
            style={{
                background: "none", border: "1px solid #E8E4DF", padding: "8px 20px",
                fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase",
                color: "#A89E92", fontFamily: "inherit", fontWeight: 500, cursor: "pointer",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#111111"; e.currentTarget.style.color = "#F7F5F2"; e.currentTarget.style.borderColor = "#111111"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "#A89E92"; e.currentTarget.style.borderColor = "#E8E4DF"; }}
        >
            {children}
        </button>
    );
}

function SolidBtn({ onClick, disabled, children }) {
    return (
        <button type="button" onClick={onClick} disabled={disabled}
            style={{
                background: "#111111", color: "#F7F5F2", border: "none",
                padding: "12px 28px", fontSize: 11, letterSpacing: "0.12em",
                textTransform: "uppercase", fontFamily: "inherit", fontWeight: 500,
                cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.65 : 1,
            }}
            onMouseEnter={e => { if (!disabled) e.currentTarget.style.background = "#A63D2F"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#111111"; }}
        >
            {children}
        </button>
    );
}

function Divider() {
    return <div className="w-full my-5" style={{ height: 1, background: "#E8E4DF" }} />;
}
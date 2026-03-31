import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/CartContext";

const hexToName = {
    "#111111": "Black",
    "#FFFFFF": "White",
    "#F7F5F2": "Cream",
    "#A89E92": "Warm Grey",
    "#A63D2F": "Red",
    "#1A3A5C": "Navy",
    "#4B3728": "Brown",
};

export default function Cart() {
    const { cartItems, removeFromCart, updateQuantity } = useCart();
    const navigate = useNavigate();

    const subtotal = cartItems.reduce((sum, item) => {
        const price = parseFloat(item.price) || 0;
        const qty = parseInt(item.quantity) || 1;
        return sum + price * qty;
    }, 0);
    const FREE_SHIPPING_AT = 3000;
    const remaining = FREE_SHIPPING_AT - subtotal;
    const progress = Math.min((subtotal / FREE_SHIPPING_AT) * 100, 100);

    return (
        <div style={{ minHeight: "100vh", background: "#F7F5F2", fontFamily: "system-ui, -apple-system, sans-serif" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 40px 80px" }}>

                {/* ── Page Header ── */}
                <div style={{ marginBottom: 48 }}>
                    <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#BBAEA0", marginBottom: 10 }}>
                        Your Bag
                    </p>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 14, borderBottom: "1px solid #E8E4DF", paddingBottom: 24 }}>
                        <h1 style={{ fontFamily: "Georgia, serif", fontSize: 34, fontWeight: 400, color: "#111111", margin: 0 }}>
                            Shopping Cart
                        </h1>
                        {cartItems.length > 0 && (
                            <span style={{ fontSize: 13, color: "#BBAEA0", fontWeight: 400 }}>
                                {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
                            </span>
                        )}
                    </div>
                </div>

                {/* ── Empty State ── */}
                {cartItems.length === 0 ? (
                    <EmptyCart />
                ) : (
                    <div style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>

                        {/* ── Left — Line Items ── */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                            {cartItems.map((item, i) => (
                                <CartItem
                                    key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                                    item={item}
                                    isLast={i === cartItems.length - 1}
                                    onRemove={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                                    onQtyChange={(qty) => updateQuantity(item.id, item.selectedSize, item.selectedColor, qty)}
                                />
                            ))}

                            {/* Continue shopping */}
                            <div style={{ marginTop: 32 }}>
                                <Link
                                    to="/shop"
                                    style={{ fontSize: 11, color: "#A89E92", textDecoration: "none", letterSpacing: "0.07em", display: "inline-flex", alignItems: "center", gap: 6 }}
                                    onMouseEnter={e => e.currentTarget.style.color = "#111111"}
                                    onMouseLeave={e => e.currentTarget.style.color = "#A89E92"}
                                >
                                    ← Continue Shopping
                                </Link>
                            </div>
                        </div>

                        {/* ── Right — Order Summary ── */}
                        <div style={{ flexShrink: 0, width: 320, position: "sticky", top: 96 }}>
                            <div style={{ background: "#FFFFFF", border: "1px solid #E8E4DF", padding: "32px 28px" }}>

                                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#BBAEA0", marginBottom: 24 }}>
                                    Order Summary
                                </p>

                                {/* Subtotal row */}
                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                                    <span style={{ fontSize: 13, color: "#A89E92" }}>Subtotal</span>
                                    <span style={{ fontSize: 14, color: "#111111", fontWeight: 500 }}>
                                        ₱{subtotal.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                                    </span>
                                </div>

                                {/* Shipping row */}
                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                                    <span style={{ fontSize: 13, color: "#A89E92" }}>Shipping</span>
                                    <span style={{ fontSize: 13, color: subtotal >= FREE_SHIPPING_AT ? "#4a7c59" : "#A89E92" }}>
                                        {subtotal >= FREE_SHIPPING_AT ? "Free" : "Calculated at checkout"}
                                    </span>
                                </div>

                                {/* Free shipping progress */}
                                {remaining > 0 && (
                                    <div style={{ background: "#F7F5F2", border: "1px solid #E8E4DF", padding: "12px 14px", marginBottom: 20 }}>
                                        <p style={{ fontSize: 11, color: "#A89E92", lineHeight: 1.65, marginBottom: 10 }}>
                                            Add{" "}
                                            <span style={{ color: "#111111", fontWeight: 600 }}>
                                                ₱{remaining.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                                            </span>{" "}
                                            more to unlock free shipping
                                        </p>
                                        <div style={{ height: 2, background: "#E8E4DF", borderRadius: 0 }}>
                                            <div style={{
                                                height: 2,
                                                background: "#111111",
                                                width: `${progress}%`,
                                                transition: "width 0.4s ease",
                                            }} />
                                        </div>
                                    </div>
                                )}

                                {subtotal >= FREE_SHIPPING_AT && (
                                    <div style={{ background: "#F7F5F2", border: "1px solid #E8E4DF", padding: "10px 14px", marginBottom: 20 }}>
                                        <p style={{ fontSize: 11, color: "#4a7c59", fontWeight: 500 }}>
                                            ✓ You've unlocked free shipping
                                        </p>
                                    </div>
                                )}

                                <div style={{ height: 1, background: "#E8E4DF", marginBottom: 20 }} />

                                {/* Total */}
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 28 }}>
                                    <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#111111" }}>
                                        Total
                                    </span>
                                    <span style={{ fontSize: 22, fontWeight: 700, color: "#111111" }}>
                                        ₱{subtotal.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                                    </span>
                                </div>

                                {/* Checkout button */}
                                <CheckoutBtn onClick={() => navigate("/checkout")} />

                                <p style={{ fontSize: 10, color: "#BBAEA0", textAlign: "center", marginTop: 14, lineHeight: 1.6, letterSpacing: "0.04em" }}>
                                    Taxes &amp; duties calculated at checkout
                                </p>
                            </div>

                            {/* Trust note */}
                            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16, padding: "0 4px" }}>
                                {[
                                    "Free returns within 30 days",
                                    "Secure checkout",
                                ].map(note => (
                                    <div key={note} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                        <div style={{ width: 4, height: 4, background: "#BBAEA0", flexShrink: 0 }} />
                                        <span style={{ fontSize: 11, color: "#A89E92", letterSpacing: "0.04em" }}>{note}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
}

/* ─────────────── Cart Item Row ─────────────── */
function CartItem({ item, isLast, onRemove, onQtyChange }) {
    const imageUrl = item.image_url ? `http://localhost:3000${item.image_url}` : null;
    const colorName = item.selectedColor ? (hexToName[item.selectedColor] || item.selectedColor) : null;
    const lineTotal = ((parseFloat(item.price) || 0) * (parseInt(item.quantity) || 1)).toLocaleString("en-PH", { minimumFractionDigits: 2 });

    return (
        <div style={{ display: "flex", gap: 20, paddingTop: 28, paddingBottom: 28, borderBottom: isLast ? "none" : "1px solid #E8E4DF" }}>

            {/* Thumbnail */}
            <div style={{ flexShrink: 0, width: 96, height: 128, background: "#EDEAE5", overflow: "hidden" }}>
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={item.name}
                        onError={e => { e.target.style.display = "none"; }}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                ) : (
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ fontSize: 9, color: "#BBAEA0", letterSpacing: "0.1em" }}>NO IMG</span>
                    </div>
                )}
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", paddingTop: 2, paddingBottom: 2 }}>

                <div>
                    {/* Category label */}
                    {item.category && (
                        <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#BBAEA0", marginBottom: 6 }}>
                            {item.category}
                        </p>
                    )}

                    {/* Product name */}
                    <p style={{ fontSize: 15, color: "#111111", fontWeight: 500, lineHeight: 1.35, marginBottom: 10 }}>
                        {item.name}
                    </p>

                    {/* Size + Colour chips */}
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {item.selectedSize && (
                            <span style={{
                                fontSize: 10, color: "#A89E92", letterSpacing: "0.06em",
                                border: "1px solid #E8E4DF", padding: "3px 8px", background: "#F7F5F2"
                            }}>
                                {item.selectedSize}
                            </span>
                        )}
                        {item.selectedColor && (
                            <span style={{
                                display: "inline-flex", alignItems: "center", gap: 5,
                                fontSize: 10, color: "#A89E92", letterSpacing: "0.06em",
                                border: "1px solid #E8E4DF", padding: "3px 8px", background: "#F7F5F2"
                            }}>
                                <span style={{
                                    display: "inline-block", width: 8, height: 8, borderRadius: "50%",
                                    background: item.selectedColor,
                                    border: ["#FFFFFF", "#F7F5F2"].includes(item.selectedColor) ? "1px solid #E8E4DF" : "none",
                                }} />
                                {colorName}
                            </span>
                        )}
                    </div>
                </div>

                {/* Bottom row: qty + price */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>

                    {/* Qty stepper */}
                    <div style={{ display: "flex", alignItems: "center", border: "1px solid #E8E4DF" }}>
                        <StepBtn
                            onClick={() => item.quantity > 1 ? onQtyChange(item.quantity - 1) : onRemove()}
                            label="Decrease"
                        >−</StepBtn>
                        <span style={{ fontSize: 13, color: "#111111", fontWeight: 500, minWidth: 34, textAlign: "center" }}>
                            {item.quantity}
                        </span>
                        <StepBtn onClick={() => onQtyChange(item.quantity + 1)} label="Increase">+</StepBtn>
                    </div>

                    {/* Line price */}
                    <span style={{ fontSize: 15, color: "#111111", fontWeight: 600 }}>
                        ₱{lineTotal}
                    </span>
                </div>
            </div>

            {/* Remove */}
            <div style={{ flexShrink: 0, paddingTop: 4 }}>
                <RemoveBtn onClick={onRemove} />
            </div>
        </div>
    );
}

/* ─────────────── Qty Step Button ─────────────── */
function StepBtn({ onClick, children, label }) {
    return (
        <button
            type="button"
            aria-label={label}
            onClick={onClick}
            style={{
                width: 34, height: 34, background: "none", border: "none",
                cursor: "pointer", fontSize: 17, color: "#111111",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "inherit", lineHeight: 1,
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#F7F5F2"}
            onMouseLeave={e => e.currentTarget.style.background = "none"}
        >
            {children}
        </button>
    );
}

/* ─────────────── Remove Button ─────────────── */
function RemoveBtn({ onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            title="Remove item"
            style={{
                background: "none", border: "none", cursor: "pointer",
                padding: 0, display: "flex", alignItems: "center", justifyContent: "center",
                width: 28, height: 28,
            }}
            onMouseEnter={e => {
                e.currentTarget.querySelector("svg").setAttribute("stroke", "#A63D2F");
            }}
            onMouseLeave={e => {
                e.currentTarget.querySelector("svg").setAttribute("stroke", "#BBAEA0");
            }}
        >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#BBAEA0" strokeWidth="1.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
        </button>
    );
}

/* ─────────────── Checkout Button ─────────────── */
function CheckoutBtn({ onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            style={{
                width: "100%", background: "#111111", color: "#F7F5F2", border: "none",
                padding: "15px", fontSize: 11, letterSpacing: "0.14em",
                textTransform: "uppercase", fontFamily: "system-ui, -apple-system, sans-serif",
                fontWeight: 600, cursor: "pointer",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#A63D2F"}
            onMouseLeave={e => e.currentTarget.style.background = "#111111"}
        >
            Proceed to Checkout
        </button>
    );
}

/* ─────────────── Empty Cart ─────────────── */
function EmptyCart() {
    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 80, paddingBottom: 100, gap: 0 }}>

            {/* Icon box */}
            <div style={{
                width: 80, height: 80, border: "1px solid #E8E4DF", background: "#FFFFFF",
                display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 28
            }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#BBAEA0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 01-8 0" />
                </svg>
            </div>

            <p style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 400, color: "#111111", marginBottom: 10 }}>
                Your bag is empty
            </p>
            <p style={{ fontSize: 13, color: "#A89E92", marginBottom: 36 }}>
                Looks like you haven't added anything yet.
            </p>

            <Link
                to="/shop"
                style={{
                    display: "inline-block", background: "#111111", color: "#F7F5F2",
                    padding: "13px 32px", textDecoration: "none",
                    fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase",
                    fontFamily: "system-ui, -apple-system, sans-serif",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#A63D2F"}
                onMouseLeave={e => e.currentTarget.style.background = "#111111"}
            >
                Browse the Shop
            </Link>

            <div style={{ display: "flex", gap: 28, marginTop: 40 }}>
                {["Free returns within 30 days", "Secure checkout", "Free shipping over ₱3,000"].map(note => (
                    <span key={note} style={{ fontSize: 10, color: "#BBAEA0", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                        {note}
                    </span>
                ))}
            </div>
        </div>
    );
}
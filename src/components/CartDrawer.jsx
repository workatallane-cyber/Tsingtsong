// src/components/CartDrawer.jsx
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const currency = (n) =>
  n?.toLocaleString("en-PH", { style: "currency", currency: "PHP", minimumFractionDigits: 2 }) || "₱0.00";

export default function CartDrawer({
  open = false,
  cart = [],
  onClose = () => {},
  onUpdateQty = () => {},
  onRemove = () => {},
  onCheckout = () => {},
}) {
  const navigate = useNavigate();
  const drawerRef = useRef(null);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // close + navigate helper
  function handleViewCart() {
    onClose();
    // short delay so overlay/drawer animation finishes before route change
    setTimeout(() => navigate("/cart"), 80);
  }

  // trap scroll + focus management + Escape to close
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // focus drawer for accessibility
    setTimeout(() => {
      if (drawerRef.current) drawerRef.current.focus();
    }, 50);

    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow || "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      {/* overlay */}
      <div
        className="cart-overlay"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        ref={drawerRef}
        className="cart-drawer open"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        tabIndex={-1}
      >
        <header className="cart-header">
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden focusable="false">
              <path fill="currentColor" d="M7 4h-2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.6-.25.96 0 1.1.9 2 2 2h8v-2h-8l1.1-2h5.45c.75 0 1.41-.41 1.75-1.03L21 6H7z"></path>
            </svg>
            <h3 className="cart-title" style={{ margin: 0 }}>Your Cart</h3>
          </div>

          <button className="cart-close-btn" onClick={onClose} aria-label="Close cart" title="Close cart">
            ✕
          </button>
        </header>

        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <svg width="56" height="56" viewBox="0 0 24 24" aria-hidden>
                <path fill="currentColor" d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2zM7.2 6h11.45l-1.2 6H8.3L7.2 6zM6 2l1.5 3h11.03c.78 0 1.46.55 1.62 1.32l1.57 7.8c.05.25.08.5.08.76 0 1.1-.9 2-2 2H8v-2h10l-.85-4.2H7.45L6 2z"/>
              </svg>

              <p className="cart-empty-title">Your cart is empty</p>
              <p className="cart-empty-sub">Browse our shop and add items you love.</p>
            </div>
          ) : (
            <ul className="cart-items" role="list">
              {cart.map((item) => (
                <li key={item.id} className="cart-item" role="listitem">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="cart-item-img"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://picsum.photos/80/80?blur=6";
                    }}
                  />

                  <div className="cart-item-meta">
                    <div className="cart-item-row">
                      <div className="cart-item-title">{item.title}</div>
                      <div className="cart-item-price">{currency(item.price)}</div>
                    </div>

                    <div className="cart-item-controls">
                      <div className="qty-control" role="group" aria-label={`Quantity for ${item.title}`}>
                        <button
                          className="qty-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onUpdateQty(item.id, Math.max(1, item.qty - 1));
                          }}
                          aria-label="Decrease quantity"
                          type="button"
                        >
                          −
                        </button>

                        <div className="qty-value" aria-live="polite">{item.qty}</div>

                        <button
                          className="qty-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onUpdateQty(item.id, item.qty + 1);
                          }}
                          aria-label="Increase quantity"
                          type="button"
                        >
                          +
                        </button>
                      </div>

                      <button
                        className="cart-remove"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove(item.id);
                        }}
                        type="button"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="cart-footer">
          <div className="cart-subtotal">
            <div className="cart-subtotal-label">Subtotal</div>
            <div className="cart-subtotal-value">{currency(subtotal)}</div>
          </div>

          <div className="cart-cta-row">
            <button
              className="btn btn-outline-ghost"
              onClick={handleViewCart}
              type="button"
            >
              View Cart
            </button>

            <button
              className="btn btn-primary"
              onClick={() => {
                if (cart.length === 0) return;
                onCheckout();
              }}
              type="button"
            >
              Checkout
            </button>
          </div>
        </footer>
      </aside>
    </>
  );
}

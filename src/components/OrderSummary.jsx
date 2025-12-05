// OrderSummary.jsx
import React from "react";

const currency = (n) => `₱${n.toFixed(2)}`;

export default function OrderSummary({ cart = [], subtotal = 0, shipping = 0, tax = 0, total = 0 }) {
  return (
    <div className="card p-3 card-premium">
      <h4>Order summary</h4>
      <div className="summary-list" style={{ marginTop: 12 }}>
        {cart.length === 0 ? <div className="muted">Your cart is empty.</div> : cart.map(item => (
          <div key={item.id} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
            <img src={item.img} alt={item.title} style={{ width: 64, height: 48, objectFit: "cover", borderRadius: 8 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14 }}>{item.title}</div>
              <div className="muted small">Qty {item.qty}</div>
            </div>
            <div style={{ fontWeight: 700 }}>{currency(item.price * item.qty)}</div>
          </div>
        ))}
      </div>

      <hr style={{ border: "none", height: 1, background: "rgba(0,0,0,0.06)", margin: "12px 0" }} />

      <div style={{ display: "grid", gap: 6 }}>
        <div className="d-flex" style={{ display: "flex", justifyContent: "space-between" }}>
          <div className="muted">Subtotal</div>
          <div>{currency(subtotal)}</div>
        </div>
        <div className="d-flex" style={{ display: "flex", justifyContent: "space-between" }}>
          <div className="muted">Shipping</div>
          <div>{shipping === 0 ? "Free" : currency(shipping)}</div>
        </div>
        <div className="d-flex" style={{ display: "flex", justifyContent: "space-between" }}>
          <div className="muted">Tax</div>
          <div>{currency(tax)}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontWeight: 800 }}>
          <div>Total</div>
          <div>{currency(total)}</div>
        </div>
      </div>

      <div style={{ marginTop: 14 }} className="muted small">Shipping & taxes calculated at checkout. This demo does not process real payments.</div>
    </div>
  );
}

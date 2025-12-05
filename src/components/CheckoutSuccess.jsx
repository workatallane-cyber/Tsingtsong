// CheckoutSuccess.jsx
import React from "react";

export default function CheckoutSuccess({ order }) {
  return (
    <div style={{ padding: 28, textAlign: "center" }}>
      <div style={{ display: "inline-block", textAlign: "left", maxWidth: 700 }}>
        <h2>Order placed</h2>
        <p className="muted">Thank you — your order has been placed successfully.</p>

        <div style={{ marginTop: 16 }}>
          <div><strong>Order #</strong> {order.id}</div>
          <div><strong>Date</strong> {new Date(order.createdAt).toLocaleString()}</div>
          <div style={{ marginTop: 12 }}>
            <strong>Total</strong> ₱{order.totals.total.toFixed(2)}
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <h4>Items</h4>
          <div>
            {order.items.map(it => (
              <div key={it.id} style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8 }}>
                <img src={it.img} alt={it.title} style={{ width: 64, height: 48, objectFit: "cover", borderRadius: 6 }} />
                <div>
                  <div>{it.title}</div>
                  <div className="muted small">Qty {it.qty} • ₱{(it.price*it.qty).toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <a href="/" className="btn btn-outline">Back to shop</a>
        </div>
      </div>
    </div>
  );
}

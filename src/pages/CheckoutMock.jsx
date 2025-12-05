// src/pages/CheckoutMock.jsx
import React, { useState } from "react";

/*
  Props:
   - onComplete(order)  // called when user confirms the order (mock)
*/

const currency = (n) =>
  n?.toLocaleString("en-PH", { style: "currency", currency: "PHP", minimumFractionDigits: 2 }) || "₱0.00";

function genOrderId() {
  return `ORD-${Date.now().toString(36).toUpperCase().slice(-8)}`;
}

export default function CheckoutMock({ onComplete = () => {} }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [processing, setProcessing] = useState(false);
  const [order, setOrder] = useState(null);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!address.trim()) e.address = "Delivery address required";
    if (phone && !/^[0-9+\-\s]{7,15}$/.test(phone.trim())) e.phone = "Enter a valid phone";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function placeOrder() {
    if (!validate()) return;
    setProcessing(true);

    // simulate network/payment
    await new Promise((r) => setTimeout(r, 900));

    const orderObj = {
      id: genOrderId(),
      createdAt: new Date().toISOString(),
      shipping: { name: name.trim(), address: address.trim(), phone: phone.trim(), notes: notes.trim() },
      totals: { subtotal: 0, shipping: 0, tax: 0, total: 0 }, // mock totals; update if needed
    };

    setOrder(orderObj);
    setProcessing(false);

    // call callback so parent can clear cart or persist order
    try { onComplete(orderObj); } catch (err) { /* ignore */ }
  }

  // when there's an order, show confirmation UI
  if (order) {
    return (
      <div className="container-compact mt-4">
        <div className="card card-premium p-4" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48, lineHeight: 1, marginBottom: 8 }}>✅</div>
          <h2 style={{ margin: 0, marginBottom: 6 }}>Order placed</h2>
          <div className="small-muted" style={{ marginBottom: 18 }}>
            Thank you — your order has been received and is being processed.
          </div>

          <div style={{ display: "inline-block", textAlign: "left", maxWidth: 720, width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
              <div className="muted">Order ID</div>
              <div style={{ fontWeight: 800 }}>{order.id}</div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <div className="muted">Name</div>
              <div>{order.shipping.name}</div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 8 }}>
              <div className="muted">Delivery address</div>
              <div style={{ maxWidth: 420, textAlign: "right" }}>{order.shipping.address}</div>
            </div>

            {order.shipping.phone && (
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 8 }}>
                <div className="muted">Phone</div>
                <div>{order.shipping.phone}</div>
              </div>
            )}
          </div>

          <div style={{ marginTop: 20, display: "flex", gap: 12, justifyContent: "center" }}>
            <button
              className="btn btn-ghost"
              onClick={() => {
                // just close confirmation (stay on page)
                setOrder(null);
                setName("");
                setAddress("");
                setPhone("");
                setNotes("");
                setErrors({});
              }}
            >
              Continue shopping
            </button>

            <button
              className="btn btn-solid"
              onClick={() => {
                // let parent handle navigation to order history or similar
                if (typeof onComplete === "function") onComplete(order);
              }}
            >
              View order
            </button>
          </div>
        </div>
      </div>
    );
  }

  // default form UI
  return (
    <div className="container-compact mt-4">
      <h3>Checkout</h3>

      <div className="card card-premium p-4 mt-3" style={{ maxWidth: 840 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
          {/* left: form */}
          <div>
            <div style={{ marginBottom: 12 }}>
              <label className="form-label small-muted">Full name</label>
              <input
                className="form-control"
                placeholder="e.g. Juan Dela Cruz"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <div className="err">{errors.name}</div>}
            </div>

            <div style={{ marginBottom: 12 }}>
              <label className="form-label small-muted">Delivery address</label>
              <input
                className="form-control"
                placeholder="House / street / barangay / city"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              {errors.address && <div className="err">{errors.address}</div>}
            </div>

            <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
              <div style={{ flex: 1 }}>
                <label className="form-label small-muted">Phone (optional)</label>
                <input
                  className="form-control"
                  placeholder="+63 9xx xxx xxxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {errors.phone && <div className="err">{errors.phone}</div>}
              </div>
              <div style={{ width: 160 }}>
                <label className="form-label small-muted">Delivery type</label>
                <select className="form-control" value={"standard"} disabled>
                  <option value="standard">Standard (free over ₱3,000)</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label className="form-label small-muted">Notes (optional)</label>
              <textarea className="form-control" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-solid" onClick={placeOrder} disabled={processing}>
                {processing ? "Placing order…" : "Place order"}
              </button>

              <button
                className="btn btn-outline-light"
                onClick={() => {
                  setName("");
                  setAddress("");
                  setPhone("");
                  setNotes("");
                  setErrors({});
                }}
              >
                Cancel
              </button>
            </div>
          </div>

          {/* right: summary / friendly prompt */}
          <div>
            <div className="card card-premium p-3" style={{ textAlign: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>Ready to place order?</div>
              <div className="small-muted" style={{ marginBottom: 12 }}>
                Double-check your delivery details and press <strong>Place order</strong>.
              </div>

              <div style={{ borderTop: "1px dashed rgba(0,0,0,0.06)", paddingTop: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div className="small-muted">Items</div>
                  <div>1 item</div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div className="small-muted">Subtotal</div>
                  <div>{currency(0)}</div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <div className="small-muted">Shipping</div>
                  <div>{currency(0)}</div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 18 }}>
                  <div>Total</div>
                  <div>{currency(0)}</div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 12, textAlign: "center" }} className="small-muted">
              Payment information is simulated in this demo — no real card is charged.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

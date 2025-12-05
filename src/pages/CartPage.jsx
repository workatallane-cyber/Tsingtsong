// src/pages/CartPage.jsx
import React, { useMemo, useState } from "react";

const currency = (n) =>
  n?.toLocaleString("en-PH", { style: "currency", currency: "PHP", minimumFractionDigits: 2 }) ||
  "₱0.00";

export default function CartPage({ cart = [], onUpdateQty = () => {}, onRemove = () => {}, onCheckout = () => {} }) {
  const [delivery, setDelivery] = useState("standard");
  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    postal: "",
  });
  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvc: "" });
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const subtotal = useMemo(() => cart.reduce((s, i) => s + (i.price || 0) * (i.qty || 0), 0), [cart]);
  const shippingCost = delivery === "express" ? 249 : subtotal === 0 || subtotal > 3000 ? 0 : 149;
  const tax = +(subtotal * 0.12).toFixed(2);
  const total = +(subtotal + shippingCost + tax).toFixed(2);

  function updateShipping(field, value) {
    setShippingInfo((s) => ({ ...s, [field]: value }));
  }
  function updateCard(field, value) {
    setCard((c) => ({ ...c, [field]: value }));
  }

  function validateAll() {
    const e = {};
    if (!shippingInfo.fullName.trim()) e.fullName = "Full name required";
    if (!shippingInfo.address.trim()) e.address = "Address required";
    if (!shippingInfo.city.trim()) e.city = "City required";
    if (!/^\d{3,6}$/.test((shippingInfo.postal || "").trim())) e.postal = "Postal/ZIP required";

    const num = (card.number || "").replace(/\s+/g, "");
    if (!card.name.trim()) e.card_name = "Name on card required";
    if (!/^\d{12,19}$/.test(num)) e.card_number = "Invalid card number";
    if (!/^\d{2}\/\d{2}$/.test(card.expiry)) e.card_expiry = "Expiry MM/YY";
    if (!/^\d{3,4}$/.test(card.cvc)) e.card_cvc = "CVC required";

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handlePlaceOrder() {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    if (!validateAll()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 900));

    const order = {
      id: `ORD-${Date.now().toString(36).slice(-8).toUpperCase()}`,
      items: cart,
      totals: { subtotal, shipping: shippingCost, tax, total },
      shipping: { ...shippingInfo, method: delivery },
      payment: { brand: "card", last4: (card.number || "").replace(/\D/g, "").slice(-4) },
      createdAt: new Date().toISOString(),
    };

    setPlacing(false);
    onCheckout(order);
  }

  function formatCardNumber(v = "") {
    return v.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
  }
  function formatExpiry(v = "") {
    const s = v.replace(/\D/g, "").slice(0, 4);
    if (s.length <= 2) return s;
    return s.slice(0, 2) + "/" + s.slice(2);
  }

  return (
    <div className="container-compact mt-4">
      <h3 style={{ marginBottom: 18 }}>Your cart</h3>

      {cart.length === 0 ? (
        <div className="card card-premium p-4 muted">Your cart is empty. Browse the shop and add items you love.</div>
      ) : (
        <div className="row g-4">
          {/* cart list */}
          <div className="col-lg-8">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {cart.map((item) => (
                /* clean centered-image cart item */
                <div key={item.id} className="card cart-item-clean card-premium p-3">
                  {/* left: title + SKU */}
                  <div className="ci-left">
                    <div className="ci-title">{item.title}</div>
                    <div className="ci-sub muted">SKU {item.id}</div>
                  </div>

                  {/* center: centered image */}
                  <div className="ci-center">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="ci-thumb"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "https://picsum.photos/220/220?blur=6";
                      }}
                    />
                  </div>

                  {/* right: price, qty, remove (NOTE: removed duplicate unit price) */}
                  <div className="ci-right">
                    <div className="ci-price">{currency((item.price || 0) * (item.qty || 0))}</div>

                    <div className="ci-qty">
                      <button className="qty-btn outline" onClick={() => onUpdateQty(item.id, Math.max(1, item.qty - 1))}>−</button>
                      <div className="qty-value">{item.qty}</div>
                      <button className="qty-btn outline" onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.title}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* checkout card (untouched) */}
          <div className="col-lg-4">
            <div className="card card-premium p-3 checkout-card">
              <div className={`checkout-condensed ${checkoutOpen ? "hidden" : ""}`}>
                <div style={{ marginBottom: 12 }}>
                  <div className="small-muted">Subtotal</div>
                  <div style={{ fontWeight: 800, fontSize: 20 }}>{currency(subtotal)}</div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div className="small-muted">Shipping</div>
                  <div>{shippingCost === 0 ? "Free" : currency(shippingCost)}</div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <div className="small-muted">Tax (12%)</div>
                  <div>{currency(tax)}</div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <div style={{ fontWeight: 800 }}>Total</div>
                  <div style={{ fontSize: 20, fontWeight: 900 }}>{currency(total)}</div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    className="btn btn-dark btn-lg"
                    onClick={() => {
                      setCheckoutOpen(true);
                      setTimeout(() => {
                        const el = document.querySelector(".checkout-card");
                        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                      }, 80);
                    }}
                    style={{ flex: 1 }}
                  >
                    Checkout
                  </button>
                  <a className="btn btn-outline-light" href="/shop" style={{ flex: 1, textAlign: "center" }}>
                    Continue shopping
                  </a>
                </div>
              </div>

              <div className={`checkout-panel ${checkoutOpen ? "open" : ""}`} aria-hidden={!checkoutOpen}>
                <div style={{ marginBottom: 12 }}>
                  <div className="small-muted">Delivery</div>
                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    <label style={{ flex: 1 }}>
                      <input type="radio" name="delivery" checked={delivery === "standard"} onChange={() => setDelivery("standard")} />{" "}
                      Standard ({shippingCost === 0 ? "Free" : currency(149)})
                    </label>
                    <label style={{ flex: 1 }}>
                      <input type="radio" name="delivery" checked={delivery === "express"} onChange={() => setDelivery("express")} />{" "}
                      Express ({currency(249)})
                    </label>
                  </div>
                </div>

                <div style={{ marginBottom: 12 }}>
                  <div className="small-muted" style={{ marginBottom: 8 }}>Shipping info</div>

                  <input className="form-control" placeholder="Full name" value={shippingInfo.fullName} onChange={(e) => updateShipping("fullName", e.target.value)} />
                  {errors.fullName && <div className="err">{errors.fullName}</div>}
                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    <input className="form-control" placeholder="City" value={shippingInfo.city} onChange={(e) => updateShipping("city", e.target.value)} />
                    <input className="form-control" placeholder="Postal" value={shippingInfo.postal} onChange={(e) => updateShipping("postal", e.target.value)} style={{ width: 110 }} />
                  </div>
                  <input className="form-control" placeholder="Address" style={{ marginTop: 8 }} value={shippingInfo.address} onChange={(e) => updateShipping("address", e.target.value)} />
                  {errors.address && <div className="err">{errors.address}</div>}
                </div>

                <div style={{ marginBottom: 12 }}>
                  <div className="small-muted" style={{ marginBottom: 8 }}>Payment</div>
                  <input className="form-control" placeholder="Name on card" value={card.name} onChange={(e) => updateCard("name", e.target.value)} />
                  {errors.card_name && <div className="err">{errors.card_name}</div>}
                  <input
                    className="form-control"
                    placeholder="Card number"
                    value={card.number}
                    onChange={(e) => updateCard("number", formatCardNumber(e.target.value))}
                    style={{ marginTop: 8 }}
                  />
                  {errors.card_number && <div className="err">{errors.card_number}</div>}
                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    <input className="form-control" placeholder="MM/YY" value={card.expiry} onChange={(e) => updateCard("expiry", formatExpiry(e.target.value))} style={{ width: 110 }} />
                    <input className="form-control" placeholder="CVC" value={card.cvc} onChange={(e) => updateCard("cvc", e.target.value.replace(/\D/g, "").slice(0, 4))} style={{ width: 110 }} />
                  </div>
                  {(errors.card_expiry || errors.card_cvc) && <div className="err" style={{ marginTop: 6 }}>{errors.card_expiry || errors.card_cvc}</div>}
                </div>

                <div style={{ borderTop: "1px solid rgba(0,0,0,0.04)", paddingTop: 12, marginTop: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <div className="small-muted">Shipping</div>
                    <div>{shippingCost === 0 ? "Free" : currency(shippingCost)}</div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                    <div className="small-muted">Tax (12%)</div>
                    <div>{currency(tax)}</div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <div style={{ fontWeight: 800 }}>Total</div>
                    <div style={{ fontSize: 20, fontWeight: 900 }}>{currency(total)}</div>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn btn-solid w-100" onClick={handlePlaceOrder} disabled={placing}>
                      {placing ? "Placing order…" : "Place order"}
                    </button>
                    <button
                      className="btn btn-outline-light"
                      onClick={() => {
                        setCheckoutOpen(false);
                        setTimeout(() => {
                          const el = document.querySelector(".checkout-condensed .btn-dark");
                          if (el) el.focus();
                        }, 120);
                      }}
                      aria-label="Cancel checkout"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
              {/* end checkout-panel */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

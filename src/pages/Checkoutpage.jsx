// CheckoutPage.jsx
import React, { useState, useEffect } from "react";
import OrderSummary from "../components/OrderSummary";
import CheckoutSuccess from "../components/CheckoutSuccess";

/*
Props expected:
- cart: array of items { id, title, price, qty, img }
- onPlaceOrder: optional callback (order) => {}
- onClearCart: optional callback to clear cart after order
*/

const initialShipping = {
  fullName: "",
  email: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  region: "",
  postal: "",
  country: "Philippines",
};

const initialCard = {
  name: "",
  number: "",
  expiry: "",
  cvc: "",
};

// Luhn check for card number
function luhnCheck(num = "") {
  const s = num.replace(/\D/g, "");
  let sum = 0;
  let alt = false;
  for (let i = s.length - 1; i >= 0; i--) {
    let n = parseInt(s[i], 10);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return s.length >= 12 && sum % 10 === 0;
}

export default function CheckoutPage({
  cart = [],
  onPlaceOrder = () => {},
  onClearCart = () => {},
}) {
  const [step, setStep] = useState(0); // 0: shipping, 1: payment, 2: review, 3: success
  const [shipping, setShipping] = useState(initialShipping);
  const [card, setCard] = useState(initialCard);
  const [paymentMethod, setPaymentMethod] = useState("cod"); // "cod" | "online" | "card"
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shippingCost = subtotal > 3000 || subtotal === 0 ? 0 : 199; // free over 3k
  const tax = +(subtotal * 0.12).toFixed(2);
  const total = +(subtotal + shippingCost + tax).toFixed(2);

  function updateShip(field, value) {
    setShipping((s) => ({ ...s, [field]: value }));
  }
  function updateCard(field, value) {
    setCard((c) => ({ ...c, [field]: value }));
  }

  function validateShipping() {
    const err = {};
    if (!shipping.fullName.trim()) err.fullName = "Full name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email))
      err.email = "Valid email required";
    if (!shipping.address1.trim()) err.address1 = "Address is required";
    if (!shipping.city.trim()) err.city = "City is required";
    if (!shipping.postal.trim()) err.postal = "Postal/ZIP required";
    setErrors(err);
    return Object.keys(err).length === 0;
  }

  function validateCard() {
    // if not paying by card, skip card validation
    if (paymentMethod !== "card") {
      setErrors({});
      return true;
    }

    const err = {};
    const num = card.number.replace(/\s+/g, "");
    if (!card.name.trim()) err.name = "Name on card required";
    if (!luhnCheck(num)) err.number = "Enter a valid card number";
    if (!/^\d{2}\/\d{2}$/.test(card.expiry))
      err.expiry = "Expiry must be MM/YY";
    else {
      // expiry basic check
      const [mm, yy] = card.expiry.split("/");
      const exp = new Date(Number("20" + yy), Number(mm) - 1, 1);
      const now = new Date();
      if (exp < new Date(now.getFullYear(), now.getMonth(), 1))
        err.expiry = "Card expired";
    }
    if (!/^\d{3,4}$/.test(card.cvc)) err.cvc = "CVC required";
    setErrors(err);
    return Object.keys(err).length === 0;
  }

  function goNext() {
    if (step === 0) {
      if (!validateShipping()) return;
      setErrors({});
      setStep(1);
    } else if (step === 1) {
      if (!validateCard()) return;
      setErrors({});
      setStep(2);
    }
  }

  async function placeOrder() {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));

    const cardLast4 =
      paymentMethod === "card"
        ? card.number.replace(/\s/g, "").slice(-4)
        : null;

    const orderObj = {
      id: `ORD-${Date.now().toString(36).toUpperCase().slice(-8)}`,
      createdAt: new Date().toISOString(),
      items: cart,
      shipping,
      payment: {
        method: paymentMethod, // "cod" | "online" | "card"
        brand: paymentMethod === "card" ? "card" : paymentMethod,
        last4: cardLast4,
      },
      totals: { subtotal, shipping: shippingCost, tax, total },
    };

    setProcessing(false);
    setOrder(orderObj);
    setStep(3);

    const history = JSON.parse(localStorage.getItem("orders_v1") || "[]");
    history.unshift(orderObj);
    localStorage.setItem("orders_v1", JSON.stringify(history));
    onPlaceOrder(orderObj);
    onClearCart();
  }

  // simple masked input helpers
  function formatCardNumber(v = "") {
    return v
      .replace(/\D/g, "")
      .slice(0, 19)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  }
  function formatExpiry(v = "") {
    const s = v.replace(/\D/g, "").slice(0, 4);
    if (s.length <= 2) return s;
    return s.slice(0, 2) + "/" + s.slice(2);
  }

  if (step === 3 && order) {
    return <CheckoutSuccess order={order} />;
  }

  // text para sa review step, depende sa method
  function renderPaymentSummary() {
    if (paymentMethod === "cod") return "Cash on delivery";
    if (paymentMethod === "online")
      return "Online payment (e-wallet / online banking)";
    const last4 = card.number.replace(/\s/g, "").slice(-4) || "••••";
    return `Card • ending •••• ${last4}`;
  }

  return (
    <div className="checkout-page container-compact">
      <div
        className="checkout-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 420px",
          gap: 28,
        }}
      >
        <div className="checkout-left">
          <div className="card card-premium p-4">
            {step === 0 && (
              <>
                <h3>Your details & shipping</h3>

                <label className="field">
                  <div className="label">Full name</div>
                  <input
                    value={shipping.fullName}
                    onChange={(e) => updateShip("fullName", e.target.value)}
                  />
                  {errors.fullName && (
                    <div className="err">{errors.fullName}</div>
                  )}
                </label>

                <label className="field">
                  <div className="label">Email</div>
                  <input
                    value={shipping.email}
                    onChange={(e) => updateShip("email", e.target.value)}
                  />
                  {errors.email && <div className="err">{errors.email}</div>}
                </label>

                <label className="field">
                  <div className="label">Phone (optional)</div>
                  <input
                    value={shipping.phone}
                    onChange={(e) => updateShip("phone", e.target.value)}
                  />
                </label>

                <label className="field">
                  <div className="label">Address line 1</div>
                  <input
                    value={shipping.address1}
                    onChange={(e) => updateShip("address1", e.target.value)}
                  />
                  {errors.address1 && (
                    <div className="err">{errors.address1}</div>
                  )}
                </label>

                <label className="field">
                  <div className="label">Address line 2 (apt, unit)</div>
                  <input
                    value={shipping.address2}
                    onChange={(e) => updateShip("address2", e.target.value)}
                  />
                </label>

                <div style={{ display: "flex", gap: 8 }}>
                  <label className="field" style={{ flex: 1 }}>
                    <div className="label">City</div>
                    <input
                      value={shipping.city}
                      onChange={(e) => updateShip("city", e.target.value)}
                    />
                    {errors.city && <div className="err">{errors.city}</div>}
                  </label>

                  <label className="field" style={{ width: 140 }}>
                    <div className="label">Postal / ZIP</div>
                    <input
                      value={shipping.postal}
                      onChange={(e) => updateShip("postal", e.target.value)}
                    />
                    {errors.postal && (
                      <div className="err">{errors.postal}</div>
                    )}
                  </label>
                </div>

                <label className="field">
                  <div className="label">Country</div>
                  <input
                    value={shipping.country}
                    onChange={(e) => updateShip("country", e.target.value)}
                  />
                </label>

                <div
                  style={{ display: "flex", gap: 8, marginTop: 14 }}
                >
                  <button
                    className="btn btn-light"
                    onClick={() =>
                      window.history.back ? window.history.back() : null
                    }
                  >
                    Back
                  </button>
                  <button
                    className="btn btn-dark ms-auto"
                    onClick={goNext}
                  >
                    Continue to payment
                  </button>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h3>Payment method</h3>

                {/* Payment method choices */}
                <div className="checkout-payment-methods">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                    />
                    <div className="payment-option-body">
                      <div className="payment-option-title">
                        Cash on delivery
                      </div>
                      <div className="payment-option-text">
                        Pay when your order arrives at your doorstep.
                      </div>
                    </div>
                  </label>

                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="online"
                      checked={paymentMethod === "online"}
                      onChange={() => setPaymentMethod("online")}
                    />
                    <div className="payment-option-body">
                      <div className="payment-option-title">
                        Online payment
                      </div>
                      <div className="payment-option-text">
                        Pay via your preferred e-wallet or online banking.
                      </div>
                    </div>
                  </label>

                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={() => setPaymentMethod("card")}
                    />
                    <div className="payment-option-body">
                      <div className="payment-option-title">
                        Credit / debit card
                      </div>
                      <div className="payment-option-text">
                        Visa, Mastercard, and major local cards.
                      </div>
                    </div>
                  </label>
                </div>

                {/* Card fields – show only if card method */}
                {paymentMethod === "card" && (
                  <>
                    <div style={{ marginTop: 18 }}>
                      <div className="muted small">Card details</div>
                    </div>

                    <label className="field">
                      <div className="label">Name on card</div>
                      <input
                        value={card.name}
                        onChange={(e) => updateCard("name", e.target.value)}
                      />
                      {errors.name && (
                        <div className="err">{errors.name}</div>
                      )}
                    </label>

                    <label className="field">
                      <div className="label">Card number</div>
                      <input
                        inputMode="numeric"
                        value={card.number}
                        onChange={(e) =>
                          updateCard("number", formatCardNumber(e.target.value))
                        }
                        placeholder="1234 5678 9012 3456"
                        maxLength={23}
                      />
                      {errors.number && (
                        <div className="err">{errors.number}</div>
                      )}
                    </label>

                    <div style={{ display: "flex", gap: 8 }}>
                      <label className="field" style={{ flex: 1 }}>
                        <div className="label">Expiry (MM/YY)</div>
                        <input
                          value={card.expiry}
                          onChange={(e) =>
                            updateCard("expiry", formatExpiry(e.target.value))
                          }
                          placeholder="MM/YY"
                          maxLength={5}
                        />
                        {errors.expiry && (
                          <div className="err">{errors.expiry}</div>
                        )}
                      </label>

                      <label className="field" style={{ width: 120 }}>
                        <div className="label">CVC</div>
                        <input
                          inputMode="numeric"
                          value={card.cvc}
                          onChange={(e) =>
                            updateCard(
                              "cvc",
                              e.target.value.replace(/\D/g, "").slice(0, 4)
                            )
                          }
                          maxLength={4}
                        />
                        {errors.cvc && (
                          <div className="err">{errors.cvc}</div>
                        )}
                      </label>
                    </div>
                  </>
                )}

                <div
                  style={{ display: "flex", gap: 8, marginTop: 14 }}
                >
                  <button
                    className="btn btn-outline"
                    onClick={() => setStep(0)}
                  >
                    Back
                  </button>
                  <button
                    className="btn btn-dark ms-auto"
                    onClick={goNext}
                  >
                    Review order
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3>Review & place order</h3>
                <div className="muted small">Shipping to</div>
                <div style={{ marginTop: 8 }}>
                  <div>
                    <strong>{shipping.fullName}</strong>
                  </div>
                  <div>
                    {shipping.address1}
                    {shipping.address2 ? `, ${shipping.address2}` : ""}
                  </div>
                  <div>
                    {shipping.city} • {shipping.postal}
                  </div>
                  <div
                    style={{ marginTop: 8 }}
                    className="muted small"
                  >
                    {shipping.email} • {shipping.phone}
                  </div>
                </div>

                <div style={{ marginTop: 18 }} className="muted small">
                  Payment
                </div>
                <div style={{ marginTop: 8 }}>{renderPaymentSummary()}</div>

                <div
                  style={{ marginTop: 20, display: "flex", gap: 8 }}
                >
                  <button
                    className="btn btn-outline"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </button>
                  <button
                    className="btn btn-dark ms-auto btn-lg"
                    onClick={placeOrder}
                    disabled={processing}
                  >
                    {processing
                      ? "Processing…"
                      : `Place order • ${total.toLocaleString("en-PH", {
                          style: "currency",
                          currency: "PHP",
                          minimumFractionDigits: 2,
                        })}`}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        <aside className="checkout-right">
          <OrderSummary
            cart={cart}
            subtotal={subtotal}
            shipping={shippingCost}
            tax={tax}
            total={total}
          />
        </aside>
      </div>
    </div>
  );
}

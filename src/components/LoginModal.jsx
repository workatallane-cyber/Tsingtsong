// src/components/LoginModal.jsx
import React, { useState, useEffect } from "react";

export default function LoginModal({ open = false, onClose = () => {}, onLogin = (data) => {} }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!open) {
      // reset fields when closing
      setEmail("");
      setPassword("");
      setRemember(false);
      setShowPwd(false);
      setErrors({});
      setLoading(false);
    } else {
      // autofocus email when opened
      setTimeout(() => {
        const el = document.getElementById("login-email");
        if (el) el.focus();
      }, 120);
    }
  }, [open]);

  function validate() {
    const e = {};
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email";
    if (!password) e.password = "Enter your password";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);

    // simulate auth delay — replace with real auth call
    try {
      await new Promise((r) => setTimeout(r, 700));
      // success (mock)
      onLogin({ email, remember });
      onClose();
    } catch (err) {
      setErrors({ form: "Login failed. Try again." });
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <div className="login-modal-backdrop" role="dialog" aria-modal="true" aria-label="Sign in">
      <div className="login-modal" role="document">
        <button className="login-close" onClick={onClose} aria-label="Close login dialog">✕</button>

        <div className="login-left">
          <div className="login-brand">
            <div className="logo-dot" aria-hidden />
            <div>
              <div className="brand-title">SUPREME</div>
              <div className="brand-sub">Premium gadgets — honest prices</div>
            </div>
          </div>

          <h3 className="login-title">Welcome back</h3>
          <p className="login-sub">Sign in to view orders, manage your cart and checkout faster.</p>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            {errors.form && <div className="form-error">{errors.form}</div>}

            <label className="field">
              <div className="field-label">Email</div>
              <input
                id="login-email"
                type="email"
                className={`field-input ${errors.email ? "invalid" : ""}`}
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
              {errors.email && <div className="field-err">{errors.email}</div>}
            </label>

            <label className="field">
              <div className="field-label">Password</div>
              <div style={{ position: "relative" }}>
                <input
                  type={showPwd ? "text" : "password"}
                  className={`field-input ${errors.password ? "invalid" : ""}`}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="pwd-toggle"
                  onClick={() => setShowPwd((s) => !s)}
                  aria-label={showPwd ? "Hide password" : "Show password"}
                >
                  {showPwd ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && <div className="field-err">{errors.password}</div>}
            </label>

            <div className="login-row">
              <label className="checkbox">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                <span>Remember me</span>
              </label>

              <a className="link-muted" href="/contact">Need help?</a>
            </div>

            <button className="btn btn-login" type="submit" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
            </button>

            <div className="or-sep"><span>or</span></div>

            <div className="social-row">
              <button type="button" className="btn btn-social btn-google" onClick={() => alert("Mock Google sign-in")}>
                Sign in with Google
              </button>
              <button type="button" className="btn btn-social btn-apple" onClick={() => alert("Mock Apple sign-in")}>
                Sign in with Apple
              </button>
            </div>
          </form>
        </div>

        <aside className="login-right" aria-hidden>
          <div className="login-visual">
            <h4>Fast checkout</h4>
            <p>Save your details for quicker checkout and order tracking.</p>
            <ul className="login-benefits">
              <li>✅ Save addresses & cards</li>
              <li>⚡ Faster checkout</li>
              <li>📦 Track orders</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

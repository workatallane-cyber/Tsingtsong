// src/components/LoginMock.jsx
import React from "react";
import "./LoginMock.css";

export default function LoginMock({ open, onClose, onSubmit }) {
  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    const email = e.target.email.value;
    const pass = e.target.password.value;
    onSubmit({ email, password: pass });
  }

  function stop(e) {
    e.stopPropagation();
  }

  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-card" onClick={stop}>
        {/* close button */}
        <button className="login-close" onClick={onClose} type="button">
          ✕
        </button>

        <div className="login-header">
          <span className="login-badge">SUPREME</span>
          <h2 className="login-title">Welcome back</h2>
          <p className="login-sub">
            Sign in to track your orders, save devices, and sync your cart.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <label className="login-field">
            <span className="login-label">Email address</span>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              className="login-input"
              required
            />
          </label>

          <label className="login-field">
            <span className="login-label">Password</span>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              className="login-input"
              required
            />
          </label>

          <div className="login-meta">
            <label className="login-remember">
              <input type="checkbox" />
              <span>Keep me signed in</span>
            </label>
            <button
              type="button"
              className="login-link"
              onClick={() => alert("Forgot password flow here")}
            >
              Forgot password?
            </button>
          </div>

          <button className="login-btn" type="submit">
            Sign in
          </button>
        </form>

        <div className="login-footer">
          <span>Don’t have an account?</span>
          <button
            type="button"
            className="login-link"
            onClick={onClose}
          >
            Continue as guest
          </button>
        </div>
      </div>
    </div>
  );
}

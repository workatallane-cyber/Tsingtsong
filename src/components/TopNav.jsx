// src/components/TopNav.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function TopNav({
  cartCount = 0,
  onOpenCart,
  onOpenLogin = () => {},
  onLogout = () => {},
  isLoggedIn = false
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ❌ Removed header-accent — this caused the white square */}
      {/* <div className="header-accent" /> */}

      <nav className="topnav navbar-custom">
        <div className="container-compact topnav-inner">

          {/* brand + burger */}
          <div className="d-flex align-items-center gap-3">
            <button
              className="topnav-burger d-md-none"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              type="button"
            >
              <span />
              <span />
            </button>

            <Link to="/" className="brand-link">
              <span className="brand-mark" />
              <span className="brand-text">SUPREME</span>
            </Link>
          </div>

          {/* main nav */}
          <nav
            className="top-nav-links"
            style={{ display: "flex", gap: "24px", alignItems: "center" }}
          >
            <Link to="/shop" className="nav-link">Shop</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            <Link to="/orders" className="nav-link">Orders</Link>
          </nav>

          {/* actions */}
          <div className="topnav-actions">

            {/* Cart */}
            <button
              className="topnav-cart"
              onClick={onOpenCart}
              type="button"
              aria-label="Open cart"
            >
              <span className="topnav-cart-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M4 5h2l1.2 11h9.6L18 8H8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="10" cy="19" r="1.3" />
                  <circle cx="16" cy="19" r="1.3" />
                </svg>
              </span>

              <span className="topnav-cart-label d-none d-md-inline">
                Cart
              </span>

              {cartCount > 0 && (
                <span className="topnav-cart-count">{cartCount}</span>
              )}
            </button>

            {/* Account buttons */}
            {!isLoggedIn ? (
              <>
                <button
                  className="account-circle"
                  onClick={onOpenLogin}
                  aria-label="Sign in"
                >
                  <span className="circle-inner">👤</span>
                </button>

                <button
                  className="topnav-account d-none d-md-inline-flex"
                  onClick={onOpenLogin}
                >
                  Login
                </button>
              </>
            ) : (
              <>
                <div className="account-circle logged-in">
                  <span className="circle-inner">✔️</span>
                </div>

                <button
                  className="topnav-account d-none d-md-inline-flex"
                  onClick={onLogout}
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-panel ${open ? "open" : ""}`} role="dialog" aria-hidden={!open}>
        <div className="container-compact py-3">
          <Link to="/shop" className="mobile-link" onClick={() => setOpen(false)}>Shop</Link>
          <Link to="/about" className="mobile-link" onClick={() => setOpen(false)}>About</Link>
          <Link to="/contact" className="mobile-link" onClick={() => setOpen(false)}>Contact</Link>
          <Link to="/orders" className="mobile-link" onClick={() => setOpen(false)}>Orders</Link>

          {!isLoggedIn ? (
            <button
              className="mobile-link mt-2"
              onClick={() => { onOpenLogin(); setOpen(false); }}
            >
              Login
            </button>
          ) : (
            <button
              className="mobile-link mt-2"
              onClick={() => { onLogout(); setOpen(false); }}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </>
  );
}

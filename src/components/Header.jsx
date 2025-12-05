import React from 'react';

export default function Header({ cartCount, onOpenCart, onSearch, onToggleMenu }) {
  return (
    <header className="bg-white border-bottom">
      <div className="container d-flex align-items-center justify-content-between py-3">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light d-md-none" onClick={onToggleMenu} aria-label="menu">☰</button>
          <a className="h5 mb-0 text-dark">LumaShop</a>
        </div>

        <div className="flex-grow-1 mx-3 d-none d-md-block">
          <input onChange={(e) => onSearch(e.target.value)} placeholder="Search products, e.g. lamp" className="form-control" />
        </div>

        <div className="d-flex align-items-center gap-2">
          <nav className="d-none d-md-flex gap-3 small text-muted">
            <a className="text-decoration-none text-muted">Home</a>
            <a className="text-decoration-none text-muted">Shop</a>
            <a className="text-decoration-none text-muted">About</a>
            <a className="text-decoration-none text-muted">Contact</a>
          </nav>

          <button onClick={onOpenCart} className="btn btn-outline-secondary position-relative">
            🛒
            {cartCount > 0 && (
              <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

// src/components/ProductCard.jsx
import React from "react";

const currency = (n) => `₱${n.toFixed(2)}`;

export default function ProductCard({ product, onQuickView = () => {}, onAdd = () => {} }) {
  // fallback image if product.img fails to load
  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = "https://picsum.photos/600/400?blur=10";
  };

  // keyboard accessible activation for quick view
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onQuickView(product);
    }
  };

  return (
    <div
      className="card card-premium p-0 h-100 product-card"
      role="button"
      tabIndex={0}
      onClick={() => onQuickView(product)}
      onKeyDown={handleKeyDown}
      aria-label={`View ${product.title}`}
      style={{ cursor: "pointer" }}
    >
      <div className="img-wrap" style={{ padding: 12 }}>
        <img
          src={product.img}
          alt={product.title}
          onError={handleImgError}
          style={{
            width: "100%",
            height: 180,
            objectFit: "contain",
            display: "block",
            borderRadius: 8,
            background: "#fff",
            padding: 8,
          }}
        />
      </div>

      <div className="p-3 d-flex flex-column justify-content-between h-100">
        <div>
          <div className="title" style={{ marginBottom: 6 }}>{product.title}</div>
          <div className="price small-muted">{currency(product.price)}</div>
        </div>

        <div className="d-flex align-items-center mt-3">
          {/* put actions to the right */}
          <div style={{ marginLeft: "auto" }}>
            <button
              type="button"
              className="btn-add"
              onClick={(e) => {
                e.stopPropagation(); // prevent card click (quick-view)
                onAdd(product);
              }}
              aria-label={`Add ${product.title} to cart`}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" style={{ display: "inline-block" }}>
                <path d="M6 6h15l-1.5 8.5a1 1 0 0 1-.98.8H9.5l-1.8 3.6A1 1 0 0 1 6.8 20H5a1 1 0 1 1 0-2h1.1l1.8-3.6L6 6z"></path>
                <circle cx="10.5" cy="21.5" r="1.5"></circle>
                <circle cx="18.5" cy="21.5" r="1.5"></circle>
              </svg>
              <span style={{ marginLeft: 8 }}>Add to cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

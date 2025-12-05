// src/components/ProductModal.jsx
import React, { useEffect, useState } from "react";

/*
Props:
- product: object (id, title, img, price, description, brand, category, colors[])
- onClose: () => void
- onAdd: (productWithMeta) => void
*/
export default function ProductModal({ product, onClose = () => {}, onAdd = () => {} }) {
  if (!product) return null;

  // fallback colors (if product.colors not provided)
  const fallbackColors = [
    { id: "black", label: "Black", hex: "#111111" },
    { id: "white", label: "White", hex: "#f6f6f6" },
    { id: "pink", label: "Pink", hex: "#f7d6d9" },
    { id: "silver", label: "Silver", hex: "#cfcfd1" },
  ];

  const colors = Array.isArray(product.colors) && product.colors.length > 0
    ? product.colors.map(c => (typeof c === 'string' ? { id: c, label: c, hex: c } : c))
    : fallbackColors;

  const [selectedColor, setSelectedColor] = useState(colors[0]?.id || null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    // reset when product changes
    setSelectedColor(colors[0]?.id || null);
    setQty(1);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  function handleAdd(e) {
    e.stopPropagation();
    const payload = {
      ...product,
      selectedColor,
      qty,
    };
    onAdd(payload);
  }

  function stop(e) { e.stopPropagation(); }

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${product.title} product details`}>
      <div className="product-modal card" onClick={stop} role="document">
        <div className="product-modal-grid">
          <div className="product-modal-left">
            <div className="product-modal-img-wrap">
              <img
                src={product.img}
                alt={product.title}
                className="product-modal-img"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "https://picsum.photos/800/800?blur=10";
                }}
              />
            </div>

            {/* small thumbs (if there are extra images) */}
            {Array.isArray(product.images) && product.images.length > 0 && (
              <div className="product-modal-thumbs">
                {product.images.map((src, i) => (
                  <button key={i} className="thumb" onClick={(ev) => {
                    ev.preventDefault();
                    // swap main image (quick local swap)
                    const imgEl = document.querySelector(".product-modal-img");
                    if (imgEl) imgEl.src = src;
                  }} aria-label={`Show image ${i + 1}`}>
                    <img src={src} alt={`${product.title} ${i+1}`} onError={(e)=>{e.currentTarget.onerror=null;e.currentTarget.src='https://picsum.photos/80/80?blur=10'}} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product-modal-right">
            <h2 className="product-modal-title">{product.title}</h2>

            <div className="product-modal-price">
              {typeof product.price === "number" ? product.price.toLocaleString('en-PH', { style: 'currency', currency: 'PHP', minimumFractionDigits: 2 }) : product.price}
            </div>

            <div className="product-modal-desc">
              {product.longDescription || product.description || "High-quality product with excellent finish and reliable performance."}
            </div>

            <div className="product-modal-meta small-muted">
              {product.brand && <span>Brand: <strong>{product.brand}</strong></span>}
              {product.category && <span style={{ marginLeft: 10 }}>• Category: <strong>{product.category}</strong></span>}
            </div>

          <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 14, marginBottom: 8 }}>Colors</div>
          <div className="swatches">
            {colors.map((c) => {
              const key = c.id || c.label;
              const isActive = selectedColor === key;

              return (
                <button
                  key={key}
                  className={`swatch ${isActive ? "active" : ""}`}
                  onClick={() => setSelectedColor(key)}
                  aria-pressed={isActive}
                  title={c.label}
                  type="button"
                >
                  <span
                    className="swatch-dot"
                    style={{ background: c.hex || c.color || "#eee" }}
                  />
                  <span className="swatch-label">{c.label}</span>
                </button>
              );
            })}
          </div>
            </div>

            <div style={{ marginTop: 18, display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button className="btn btn-outline" type="button" onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
                <input aria-label="Quantity" value={qty} onChange={(e) => {
                  const v = parseInt(e.target.value || "0", 10);
                  if (!isNaN(v) && v > 0) setQty(v);
                }} style={{ width: 56, textAlign: "center", padding: '8px 10px', borderRadius: 8, border: '1px solid rgba(0,0,0,0.08)', background: '#fff' }} />
                <button className="btn btn-outline" type="button" onClick={() => setQty(q => q + 1)} aria-label="Increase quantity">+</button>
              </div>

              <div style={{ marginLeft: "auto", display: 'flex', gap: 8 }}>
                <button className="btn-add" onClick={handleAdd} type="button">Add to Cart</button>
                <button className="btn btn-outline" onClick={onClose} type="button">Close</button>
              </div>
            </div>

            {/* small extra text */}
            <div className="small-muted" style={{ marginTop: 12 }}>
              Free shipping over ₱3,000 • 30-day returns • Secure payments
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

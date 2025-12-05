// src/pages/Home.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SAMPLE_PRODUCTS } from "../data/products";
import ImageWithFallback from "../components/ImageWithFallback"; // replace with <img /> if not available

const currency = (n) => `₱${n.toFixed(2)}`;

/* ===== Slideshow component (autoplay, pause-on-hover, arrows, dots, thumbs) ===== */
function Slideshow({ slides = [], autoMs = 4200 }) {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef(null);
  const len = slides.length;

  useEffect(() => {
    // start autoplay when slides available
    start();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [len]);

  function start() {
    stop();
    if (len > 1) {
      timerRef.current = setInterval(() => {
        setIdx((s) => (s + 1) % len);
      }, autoMs);
    }
  }

  function stop() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  function go(i) {
    setIdx(((i % len) + len) % len);
  }

  if (!slides || slides.length === 0) return null;

  return (
    <div
      className="hero-card slideshow"
      onMouseEnter={stop}
      onMouseLeave={start}
      onFocus={stop}
      onBlur={start}
      aria-roledescription="carousel"
    >
      <div className="slideshow-main" style={{ position: "relative" }}>
        {/* main image */}
        <ImageWithFallback
          src={slides[idx].img}
          alt={slides[idx].title}
          className="hero-img carousel-img"
        />

        {/* arrows */}
        <button
          className="btn btn-sm left carousel-btn"
          onClick={() => go(idx - 1)}
          aria-label="Previous slide"
          type="button"
        >
          ‹
        </button>
        <button
          className="btn btn-sm right carousel-btn"
          onClick={() => go(idx + 1)}
          aria-label="Next slide"
          type="button"
        >
          ›
        </button>

        {/* dots */}
        <div className="carousel-dots" role="tablist" aria-label="Slide dots">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              className={`carousel-dot ${i === idx ? "active" : ""}`}
              onClick={() => go(i)}
              role="tab"
              aria-selected={i === idx}
              type="button"
            />
          ))}
        </div>
      </div>

      {/* thumbnails */}
      <div
        className="slideshow-thumbs carousel-thumbs"
        style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 12 }}
      >
        {slides.map((s, i) => (
          <button
            key={s.id || i}
            className={`thumb ${i === idx ? "active" : ""}`}
            onClick={() => go(i)}
            aria-label={`Show ${s.title}`}
            style={{ padding: 0, border: "none", background: "transparent" }}
            type="button"
          >
            <ImageWithFallback
              src={s.img}
              alt={s.title}
              style={{ width: 72, height: 56, objectFit: "cover", display: "block", borderRadius: 8 }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ===== Home page component ===== */
export default function Home({ onQuickView = () => {}, onAdd = () => {} }) {
  // slideshow uses first 6 items; change count if you want different
  const slides = SAMPLE_PRODUCTS.slice(0, 6);

  // helper: image fallback (if your ImageWithFallback doesn't pass onError prop)
  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = "https://picsum.photos/600/400?blur=10";
  };

  return (
    <div>
      {/* HERO */}
      <section className="hero container-compact" style={{ alignItems: "flex-start" }}>
        <div className="hero-left" aria-labelledby="hero-title">
          {/* promo ribbon */}
          <div
            style={{
              display: "inline-block",
              background: "linear-gradient(90deg,#ffe9c6,#ffd6a5)",
              color: "#111",
              padding: "6px 10px",
              borderRadius: 10,
              fontSize: 12,
              fontWeight: 700,
              marginBottom: 10,
            }}
          >
            Free shipping over ₱3,000 • 2–4 day delivery (Metro)
          </div>

          <h1 id="hero-title">Your Source for Today’s Best Tech.</h1>

          {/* Main description — production copy */}
          <p style={{ maxWidth: 520, color: "rgba(255,255,255,0.88)", marginTop: 6 }}>
            SUPREME brings the latest smartphones and gadgets at honest, discounted prices.
            Authentic devices, fast local delivery, and secure checkout — built for modern shoppers.
          </p>

          {/* quick value bullets (compact) */}
          <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
            <div style={{ fontSize: 13, color: "var(--muted)", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, background: "var(--accent)", borderRadius: 999 }} />
              <span>2–4 day shipping</span>
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, background: "#fff", opacity: 0.12, borderRadius: 999 }} />
              <span>30-day returns</span>
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, background: "#fff", opacity: 0.12, borderRadius: 999 }} />
              <span>Secure payments</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="hero-ctas" style={{ marginTop: 18 }}>
            <Link to="/shop" className="btn-solid" aria-label="Explore shop">
              Explore shop
            </Link>
            <Link to="/about" className="btn-ghost" aria-label="Why SUPREME" style={{ marginLeft: 10 }}>
              Why SUPREME
            </Link>
          </div>

          {/* trust + contact micro copy */}
          <div
            style={{
              marginTop: 16,
              display: "flex",
              gap: 12,
              alignItems: "center",
              flexWrap: "wrap",
              color: "var(--muted)",
            }}
          >
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <img
                src="https://img.icons8.com/ios-filled/18/ffffff/lock--v1.png"
                alt="secure"
                style={{ opacity: 0.9 }}
              />
              <small>Secure checkout</small>
            </div>

            <div style={{ width: 1, height: 14, background: "rgba(255,255,255,0.06)" }} />
            <small>Support: hello@supreme.example</small>
          </div>

          {/* rotating testimonial (static example) */}
          <blockquote
            style={{
              marginTop: 14,
              color: "rgba(255,255,255,0.78)",
              fontStyle: "italic",
              borderLeft: "2px solid rgba(255,255,255,0.04)",
              paddingLeft: 12,
            }}
          >
            “Beautifully made and arrived sooner than expected — the quality is excellent.” — Ana R.
          </blockquote>
        </div>

        {/* HERO RIGHT: Slideshow */}
        <div className="hero-right" style={{ width: "60%" }}>
          <Slideshow slides={slides} autoMs={4200} />
        </div>
      </section>

      {/* FEATURED GRID */}
      <section className="container-compact mt-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Featured</h3>
          <div className="small-muted">Curated picks for you</div>
        </div>

        <div className="row g-4">
          {SAMPLE_PRODUCTS.map((p) => (
            <div key={p.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              {/* clickable card: opens quick-view (Enter/Space accessible) */}
              <div
                className="card card-premium p-0 h-100 product-card"
                role="button"
                tabIndex={0}
                onClick={() => onQuickView(p)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onQuickView(p);
                  }
                }}
                aria-label={`View ${p.title}`}
                style={{ cursor: "pointer" }}
              >
                <ImageWithFallback
                  src={p.img}
                  alt={p.title}
                  className="product-image"
                  onError={handleImgError}
                />

                <div className="p-3 d-flex flex-column justify-content-between h-100">
                  <div>
                    <div className="fw-semibold">{p.title}</div>
                    <div className="small-muted">{currency(p.price)}</div>
                  </div>

                  <div className="d-flex gap-2 mt-3" style={{ alignItems: "center" }}>
                    {/* Add to cart button; stops propagation so it doesn't open quick-view */}
                    <div style={{ marginLeft: "auto" }}>
                      <button
                        type="button"
                        className="btn-add"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAdd(p);
                        }}
                        aria-label={`Add ${p.title} to cart`}
                      >
                        {/* cart SVG (keeps it crisp) */}
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="currentColor"
                          aria-hidden="true"
                          style={{ display: "inline-block" }}
                        >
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
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES CARDS – UPDATED COPY FOR TECH / ECOMMERCE */}
      <section id="features" className="container-compact mt-5">
        <div className="row gy-4">
          <div className="col-md-4">
            <div className="card card-premium p-3">
              <div className="fw-semibold">Curated tech picks</div>
              <div className="muted small">
                Handpicked laptops and gadgets chosen for performance and value.
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card card-premium p-3">
              <div className="fw-semibold">Genuine & warranty-backed</div>
              <div className="muted small">
                Only authentic, locally supported units with official warranty.
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card card-premium p-3">
              <div className="fw-semibold">Hassle-free support</div>
              <div className="muted small">
                30-day returns and responsive support for every order.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

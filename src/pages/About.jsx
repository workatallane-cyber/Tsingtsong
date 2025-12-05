import React from 'react';


export default function About(){
return (
<div className="container-compact mt-4">
<h3>About SUPREME</h3>
<div className="about-copy">
  <h1 className="hero-title">Latest gadgets. Smarter prices.</h1>
  <p className="hero-kicker">Premium devices. Honest pricing. Fast delivery.</p>

  <p className="lead">
    We make current-generation technology accessible — by sourcing authentic stock,
    negotiating aggressive prices, and delivering a fast, reliable shopping experience.
  </p>

  <p style={{ marginTop: 8 }}>
    <strong>What we sell:</strong> the newest smartphones, wearables, audio, and accessories —
    inspected, guaranteed authentic, and offered at competitive prices.
  </p>

  <ul className="about-values" style={{ marginTop: 12 }}>
    <li><strong>Transparent pricing</strong> — no hidden fees, clear discounts.</li>
    <li><strong>Trusted inventory</strong> — inspected devices with return support.</li>
    <li><strong>Fast, secure checkout</strong> — local logistics and safe payments.</li>
  </ul>

  <div style={{ marginTop: 18 }}>
    <a className="btn btn-cta" href="/shop">Shop latest deals</a>
  </div>
</div>
</div>
);
}
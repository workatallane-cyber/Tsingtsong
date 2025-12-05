import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, onQuickView, onAdd }) {
  if (products.length === 0) return <div className="p-4 text-center text-muted">No products found.</div>;
  return (
    <div className="row g-4">
      {products.map((p) => (
        <div key={p.id} className="col-12 col-sm-6 col-lg-4">
          <ProductCard product={p} onQuickView={onQuickView} onAdd={onAdd} />
        </div>
      ))}
    </div>
  );
}

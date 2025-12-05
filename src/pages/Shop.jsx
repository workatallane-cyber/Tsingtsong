import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { SAMPLE_PRODUCTS } from '../data/products';


export default function Shop({ onQuickView, onAdd }){
const [q, setQ] = useState('');
const products = SAMPLE_PRODUCTS.filter(p => p.title.toLowerCase().includes(q.toLowerCase()) || p.description.toLowerCase().includes(q.toLowerCase()));
return (
<div className="container-compact mt-4">
<div className="d-flex justify-content-between align-items-center mb-3">
<h3>Shop</h3>
<div style={{width:320}}>
<input placeholder="Search products" className="form-control search-input" onChange={(e)=>setQ(e.target.value)} />
</div>
</div>


<div className="row g-4">
{products.map(p => (
<div key={p.id} className="col-12 col-sm-6 col-lg-4">
<ProductCard product={p} onQuickView={onQuickView} onAdd={onAdd} />
</div>
))}
</div>
</div>
);
}
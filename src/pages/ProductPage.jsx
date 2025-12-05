import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SAMPLE_PRODUCTS } from '../data/products';


export default function ProductPage({ onAdd, onQuickView }){
const { id } = useParams();
const p = SAMPLE_PRODUCTS.find(x=>x.id===id);
const navigate = useNavigate();
if(!p) return <div className="container-compact mt-5">Product not found</div>;
return (
<div className="container-compact mt-4">
<div className="row g-4">
<div className="col-md-6">
<div className="card card-premium p-0">
<img src={p.img} className="card-img-hero" alt={p.title} />
</div>
</div>
<div className="col-md-6">
<h2>{p.title}</h2>
<div className="price mb-2">₱{p.price.toFixed(2)}</div>
<div className="muted mb-3">{p.description}</div>
<div className="d-flex gap-2">
<button className="btn btn-light" onClick={()=>{onAdd(p); navigate('/cart')}}>Buy now</button>
<button className="btn btn-outline-light" onClick={()=>onQuickView(p)}>Quick view</button>
</div>
</div>
</div>
</div>
);
}
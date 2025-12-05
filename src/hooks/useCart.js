import { useEffect, useState } from 'react';
export default function useCart(){
  const [cart,setCart] = useState(()=>{ try{ return JSON.parse(localStorage.getItem('supreme_cart_v1')||'[]') }catch(e){return []} });
  useEffect(()=> localStorage.setItem('supreme_cart_v1', JSON.stringify(cart)), [cart]);
  function add(p){ setCart(c=>{ const f=c.find(x=>x.id===p.id); if(f) return c.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x); return [...c,{...p,qty:1}]; }); }
  function updateQty(id,qty){ setCart(c=>c.map(x=>x.id===id?{...x,qty:Math.max(1,qty)}:x)); }
  function remove(id){ setCart(c=>c.filter(x=>x.id!==id)); }
  function clear(){ setCart([]); }
  return { cart, add, updateQty, remove, clear };
}

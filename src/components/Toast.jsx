import React, { useEffect } from 'react';

export default function Toast({ message, onClose=()=>{}, duration=2200 }) {
  useEffect(()=>{
    const t = setTimeout(()=> onClose(), duration);
    return ()=> clearTimeout(t);
  },[]);

  return (
    <div style={{
      position:'fixed', right:20, bottom:20, background:'#111', color:'#fff', padding:'10px 14px', borderRadius:8, boxShadow:'0 8px 30px rgba(0,0,0,0.6)', zIndex:4000
    }} role="status" aria-live="polite">
      {message}
    </div>
  );
}
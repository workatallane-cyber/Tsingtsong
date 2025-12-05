import React, { useState } from 'react';

export default function ImageWithFallback({ src, alt, className='', style={}, loader, fallback='/fallback.png', ...props }) {
  const [err, setErr] = useState(false);
  const srcToUse = err ? fallback : src;
  return (
    <>
      { !src && loader ? loader : null }
      <img
        src={srcToUse}
        alt={alt}
        className={className}
        style={style}
        loading="lazy"
        onError={()=>setErr(true)}
        {...props}
      />
    </>
  );
}

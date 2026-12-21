import { useState } from 'react';

// Shows <img> if `src` loads; otherwise the colored placeholder (bg / fg / label).
export default function Picture({ src, alt = '', label, bg, fg, pad = 20, eager = false, style }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        style={{ display: 'block', objectFit: 'cover', ...style }}
      />
    );
  }

  return (
    <div style={{ background: bg, color: fg, fontSize: 13, fontWeight: 700, padding: pad, boxSizing: 'border-box', overflow: 'hidden', ...style }}>
      {label}
    </div>
  );
}
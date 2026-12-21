import { Link } from 'react-router-dom';

const pill = {
  display: 'inline-flex', alignItems: 'center', height: 48, padding: '0 26px',
  borderRadius: 999, background: '#9DEB00', color: '#000', fontSize: 13,
  fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase',
};

// circle="lime" (default) or "dark" (black circle with a green arrow, used on white cards)
export default function ArrowButton({ to, children, circle = 'lime' }) {
  const dark = circle === 'dark';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <Link to={to} style={pill}>{children}</Link>
      <Link to={to} aria-label={children}
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', background: dark ? '#000' : '#9DEB00' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={dark ? '#9DEB00' : '#000'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
      </Link>
    </div>
  );
}
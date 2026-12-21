import { Link } from 'react-router-dom';

export default function PageHero({ title = 'About Us' }) {
  return (
    <section style={{ maxWidth: 1320, margin: '0 auto', padding: '32px 32px 0', display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      <div style={{ flex: '1 1 420px', minHeight: 260, borderRadius: 20, background: 'linear-gradient(135deg,#141414 0%,#050505 70%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18, padding: '40px 48px', boxSizing: 'border-box' }}>
        <div style={{ color: '#fff', fontSize: 46, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05 }}>{title}</div>
        <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 700, color: '#fff' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24, borderRadius: 6, background: '#9DEB00' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 11l9-8 9 8M5 10v10h14V10" />
            </svg>
          </span>
          <Link className="ix-c" to="/" style={{ color: '#fff' }}>Home</Link>
          <span aria-hidden="true" style={{ color: '#8a8a8a' }}>/</span>
          <span>{title}</span>
        </nav>
      </div>
      <div aria-hidden="true"
        style={{ flex: '1 1 420px', minHeight: 260, borderRadius: 20, background: 'radial-gradient(circle at 78% 30%,#d9f56a 0%,rgba(157,235,0,0) 38%),radial-gradient(circle at 20% 90%,#3a2c18 0%,rgba(58,44,24,0) 55%),linear-gradient(135deg,#d8a24a,#7a4a2c)' }} />
    </section>
  );
}
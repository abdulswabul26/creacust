import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Portfolio', '/portfolio'],
  ['Contact', '/contact'],
];

const pill = {
  alignItems: 'center', height: 48, padding: '0 26px', borderRadius: 999,
  background: '#9DEB00', color: '#000', fontSize: 13, fontWeight: 700,
  letterSpacing: '.06em', textTransform: 'uppercase',
};

export default function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the page changes
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: '#000', borderBottom: '1px solid #1f1f1f' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '14px clamp(20px, 4vw, 32px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px 32px' }}>
        <Link to="/" aria-label="Creacust home"
          style={{ color: '#fff', fontSize: 'clamp(24px, 4vw, 30px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1 }}>
          CREA<span style={{ color: '#9DEB00' }}>CUST</span>
        </Link>

        <button type="button" className="nav-burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="main-nav"
          onClick={() => setOpen(!open)}
          style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '1px solid #3a3a3a', background: 'transparent', cursor: 'pointer' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <nav id="main-nav" aria-label="Main" className="nav-links" data-open={open}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 36px' }}>
          {links.map(([label, to]) => (
            <Link key={to} to={to} className="nl"
              aria-current={pathname === to ? 'page' : undefined}
              style={{ color: pathname === to ? '#9DEB00' : '#fff', fontSize: 13, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' }}>
              {label}
            </Link>
          ))}
          <Link to="/contact" className="nav-mobile-only" style={pill}>Get a quote</Link>
        </nav>

        <div className="nav-cta" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Link to="/contact" aria-label="Get a quote" 
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', background: '#9DEB00' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </Link>

          <Link to="/contact" style={{ ...pill, display: 'inline-flex' }}>Get a quote</Link>
          <Link to="/contact" aria-label="Get a quote"
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', background: '#9DEB00',}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}
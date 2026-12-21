import { Link, useLocation } from 'react-router-dom';
import ArrowButton from '../components/ArrowButton.jsx';   // in pages
import Tag from '../components/Tag.jsx';


const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Portfolio', '/portfolio'],
  ['Contact', '/contact'],
];

const pill = {
  display: 'inline-flex', alignItems: 'center', height: 48, padding: '0 26px',
  borderRadius: 999, background: '#9DEB00', color: '#000', fontSize: 13,
  fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase',
};

export default function Nav() {
  const { pathname } = useLocation();

  return (
    <header style={{ background: '#000', borderBottom: '1px solid #1f1f1f' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '18px 32px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px 32px' }}>
        <Link to="/" aria-label="Indevo home" style={{ color: '#fff', fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1 }}>
          CREA<span style={{ color: '#9DEB00' }}>CUST</span>
        </Link>

        <nav aria-label="Main" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 36px' }}>
          {links.map(([label, to]) => (
            <Link key={to} to={to} className="nl"
              style={{ color: pathname === to ? '#9DEB00' : '#fff', fontSize: 13, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' }}>
              {label}
            </Link>
          ))}
        </nav>

        <ArrowButton to="/contact">Get a quote</ArrowButton>
      </div>
    </header>
  );
}
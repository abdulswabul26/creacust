import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import Footer from '../components/Footer.jsx';

export default function NotFound() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#000', color: '#fff' }}>
      <Nav />
      <section style={{ maxWidth: 1320, margin: '0 auto', padding: '140px 32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
        <div style={{ fontSize: 120, fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1, color: '#9DEB00' }}>404</div>
        <h1 style={{ margin: 0, fontSize: 40, fontWeight: 500, letterSpacing: '-0.02em' }}>This page doesn’t exist</h1>
        <Link to="/"
          style={{ display: 'inline-flex', alignItems: 'center', height: 48, padding: '0 26px', borderRadius: 999, background: '#9DEB00', color: '#000', fontSize: 13, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' }}>
          Back to home
        </Link>
      </section>
      <Footer />
    </div>
  );
}
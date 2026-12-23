import { useState } from 'react';
import Nav from '../components/Nav.jsx';
import PageHero from '../components/PageHero.jsx';
import Footer from '../components/Footer.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
// usePageMeta({
//   title: 'Portfolio | Creacust',
//   description: 'Selected websites, apps and software built by Creacust.',
//   path: '/portfolio',
// });



const categories = ['All', 'Web', 'Mobile', 'Software'];

// [title, category, background, text color]
const projects = [
  ['Company Website', 'Web', '#E8C21A', '#3a2f00'],
  ['Online Store', 'Web', '#C78478', '#3a1410'],
  ['Booking App', 'Mobile', '#8ec6e0', '#0b2733'],
  ['Delivery App', 'Mobile', '#f0a21a', '#3a2400'],
  ['Inventory System', 'Software', '#e0446e', '#3a0716'],
  ['Admin Dashboard', 'Software', '#9DEB00', '#1a2b00'],
];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? projects : projects.filter((p) => p[1] === active);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#000', color: '#fff' }}>
      <Nav />
      <PageHero title="Portfolio" />

      <section style={{ maxWidth: 1320, margin: '0 auto', padding: '96px 32px' }}>
        <div role="tablist" aria-label="Filter projects"
          style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 64 }}>
          {categories.map((c) => {
            const on = active === c;
            return (
              <button key={c} type="button" role="tab" aria-selected={on} onClick={() => setActive(c)}
                style={{
                  height: 44, padding: '0 22px', borderRadius: 999, cursor: 'pointer',
                  border: on ? '1px solid #9DEB00' : '1px solid #3a3a3a',
                  background: on ? '#9DEB00' : 'transparent',
                  color: on ? '#000' : '#fff',
                  fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 700,
                  letterSpacing: '.06em', textTransform: 'uppercase',
                }}>
                {c}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: '48px 32px' }}>
          {visible.map(([title, category, bg, fg]) => (
            <a key={title} href="#" className="ix-card" onClick={(e) => e.preventDefault()}
              style={{ color: '#fff', display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ width: '100%', aspectRatio: '1 / 1', borderRadius: 22, background: bg, color: fg, fontSize: 13, fontWeight: 700, padding: 20, boxSizing: 'border-box' }}>
                Project image: {title}
              </div>
              <div>
                <div className="ix-ttl" style={{ fontSize: 22, fontWeight: 500 }}>{title}</div>
                <div style={{ marginTop: 6, fontSize: 13, fontWeight: 700, color: '#a1a1a1' }}>{category}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
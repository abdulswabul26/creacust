import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import Marquee from '../components/Marquee.jsx';
import Footer from '../components/Footer.jsx';

import Picture from '../components/Picture.jsx';



const pill = {
  display: 'inline-flex', alignItems: 'center', height: 48, padding: '0 26px',
  borderRadius: 999, background: '#9DEB00', color: '#000', fontSize: 13,
  fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase',
};

const tag = {
  display: 'inline-block', padding: '7px 16px', borderRadius: 999, background: '#000',
  color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '.08em',
  textTransform: 'uppercase', boxShadow: 'inset 0 -3px 0 #9DEB00',
};

const circleBtn = {
  position: 'absolute', top: '50%', width: 44, height: 44, borderRadius: '50%',
  border: 0, background: '#000', color: '#fff', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};

const stats = [
  ['12', '+', 'Years in design'],
  ['10', 'M', 'Happy clients'],
  ['35', 'K', 'Projects done'],
];

const services = [
  ['Websites & Web Apps', ['Business websites', 'Web portals & dashboards', 'Online stores']],
  ['Mobile Apps', ['Android & iOS', 'Mobile money payments', 'Push notifications']],
  ['Custom Business Software', ['Inventory & sales systems', 'Booking & scheduling', 'Reports & analytics']],
  ['Automation & Digitisation', ['Replace manual records', 'Connect your existing tools', 'Staff training']],
  ['Security & Data Protection', ['Security reviews', 'Access control', 'Backups & recovery']],
  ['Cloud & Hosting', ['Hosting & domains', 'Moving to the cloud', 'Cost-aware setup']],
];

const projects = [
  ['UI/UX Design', 'Branding', '#E8C21A', '#3a2f00'],
  ['Creative Branding', 'Branding', '#C78478', '#3a1410'],
];

const clients = ['Northwind', 'Lumen&Co', 'Altura', 'Orbital', 'Kestrel', 'Vantage'];

export default function Home() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#000', color: '#fff' }}>
      <Nav />

      {/* Hero */}
      <section style={{ position: 'relative', minHeight: 640, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Picture
            src="/images/hero.jpg"
            alt=""
            eager
            label="Hero photo: team at work"
            bg="linear-gradient(120deg,#2a1d14,#0d0d10 60%,#1b2412)"
            fg="#6b6b6b"
            pad={24}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            />
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.72))', pointerEvents: 'none' }} />
        <button type="button" aria-label="Previous slide" style={{ ...circleBtn, left: 20 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
        </button>
        <button type="button" aria-label="Next slide" style={{ ...circleBtn, right: 20 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
        <div style={{ position: 'relative', maxWidth: 900, padding: '96px 32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
          <div style={{ fontSize: 14, fontWeight: 500, letterSpacing: '.04em' }}>Creative Digital Agency</div>
          <h1 style={{ margin: 0, fontSize: 80, fontWeight: 500, letterSpacing: '-0.035em', lineHeight: 1.02 }}>
            Elevating Digital Brands With Creativity
          </h1>
          <p style={{ margin: 0, maxWidth: 640, fontSize: 17, lineHeight: 1.55, fontWeight: 500 }}>
            Our journey has been more than just staying on trends. It is about helping build meaningful digital experiences that resonate with your target audience through crafted visuals.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
            <Link to="/about" style={pill}>Learn more</Link>
            <Link to="/about" aria-label="Learn more"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', background: '#9DEB00' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* About + stats */}
      <section style={{ maxWidth: 1376, margin: '32px auto 0', padding: '0 24px' }}>
        <div style={{ background: '#fff', color: '#0a0a0a', borderRadius: 28, padding: '72px 32px 64px', display: 'flex', flexWrap: 'wrap', gap: '40px 48px' }}>
          <div style={{ flex: '1 1 180px', maxWidth: 360 }}><span style={tag}>About us</span></div>
          <div style={{ flex: '2 1 520px', display: 'flex', flexDirection: 'column', gap: 56 }}>
            <p style={{ margin: 0, fontSize: 32, lineHeight: 1.3, fontWeight: 500, letterSpacing: '-0.01em', maxWidth: 760 }}>
              We are a creative team dedicated to crafting innovative designs and strategies that help brands stand out and connect with their audience. At Creacust, we believe in the power of creativity to captivate audiences and build meaningful connections.
            </p>
            {/* <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 20 }}>
              {stats.map(([num, suffix, label]) => (
                <div key={label} style={{ border: '1px solid #e4e4e4', borderRadius: '0 120px 0 0', padding: '28px 24px' }}>
                  <div style={{ fontSize: 48, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1 }}>
                    {num}<sup style={{ fontSize: 24 }}>{suffix}</sup>
                  </div>
                  <div style={{ marginTop: 14, fontSize: 14, color: '#5a5a5a' }}>{label}</div>
                </div>
              ))}
            </div> */}
          </div>
        </div>
      </section>

      {/* Services list */}
      <section style={{ maxWidth: 1320, margin: '0 auto', padding: '96px 32px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '24px 48px', alignItems: 'flex-start' }}>
          <span style={{ display: 'inline-block', padding: '7px 16px', border: '1px solid #3a3a3a', borderRadius: 999, fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase' }}>
            Our services
          </span>
          <p style={{ margin: 0, maxWidth: 600, fontSize: 22, lineHeight: 1.4, fontWeight: 500 }}>
            We offer tailored creative solutions to elevate your brand and drive success, exceeding your expectations.
          </p>
        </div>
        <div style={{ marginTop: 56, borderTop: '1px solid #262626' }}>
          {services.map(([name, items], i) => (
            <Link key={name} to="/services" className="ix-row"
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 32px', padding: '28px 0', borderBottom: '1px solid #262626', color: '#fff' }}>
              <span style={{ width: 32, fontSize: 12, color: '#a1a1a1' }}>{String(i + 1).padStart(2, '0')}</span>
              <span className="ix-name" style={{ flex: '1 1 300px', fontSize: 44, fontWeight: 300, letterSpacing: '-0.02em' }}>{name}</span>
              <span style={{ flex: '1 1 340px', display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '6px 32px', fontSize: 13, color: '#a1a1a1' }}>
                {items.map((item) => <span key={item}>{item}</span>)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Marquee />

      {/* Portfolio */}
      <section style={{ maxWidth: 1320, margin: '0 auto', padding: '112px 32px 40px', textAlign: 'center' }}>
        <span style={{ display: 'inline-block', padding: '8px 20px', border: '1px solid #3a3a3a', borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase' }}>
          Portfolio
        </span>
        <h2 style={{ margin: '28px auto 64px', maxWidth: 760, fontSize: 52, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.12 }}>
          Our user-centered design encourages productivity.
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 48px', justifyContent: 'center', textAlign: 'left' }}>
          {projects.map(([title, category, bg, fg]) => (
            <Link key={title} to="/portfolio" className="ix-card"
              style={{ flex: '1 1 360px', maxWidth: 560, color: '#fff', display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ width: '100%', aspectRatio: '1 / 1', borderRadius: 22, background: bg, color: fg, fontSize: 13, fontWeight: 700, padding: 20, boxSizing: 'border-box' }}>
                Project image: {title}
              </div>
              <div>
                <div className="ix-ttl" style={{ fontSize: 22, fontWeight: 500 }}>{title}</div>
                <div style={{ marginTop: 6, fontSize: 13, fontWeight: 700, color: '#a1a1a1' }}>{category}</div>
              </div>
            </Link>
          ))}
        </div>
        <div aria-hidden="true" style={{ marginTop: 48, display: 'flex', justifyContent: 'center', gap: 8 }}>
          <span style={{ width: 20, height: 6, borderRadius: 3, background: '#9DEB00' }} />
          {[0, 1, 2].map((n) => <span key={n} style={{ width: 6, height: 6, borderRadius: 3, background: '#555' }} />)}
        </div>
      </section>

      {/* Testimonial */}
      <section style={{ maxWidth: 1376, margin: '72px auto', padding: '0 24px' }}>
        <div style={{ background: '#fff', color: '#0a0a0a', borderRadius: 28, padding: '72px 56px 64px', display: 'flex', flexDirection: 'column', gap: 56 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 64px', alignItems: 'flex-start' }}>
            <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 20 }}>
              <span style={{ ...tag, alignSelf: 'flex-start', padding: '6px 14px' }}>Testimonial</span>
              <h2 style={{ margin: 0, fontSize: 38, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                Trusted by 32,000+ customers feedback worldwide
              </h2>
            </div>
            <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: 28 }}>
              <p style={{ margin: 0, fontSize: 21, lineHeight: 1.5, color: '#3d3d3d' }}>
                “Creacust is far more than just a service provider. They’re a true extension of our team. Their customized marketing strategies have not only driven remarkable sales growth.”
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 52, height: 52, borderRadius: '50%', background: '#e9b44c' }} />
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>Aria Joey</div>
                  <div style={{ marginTop: 3, fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#5a5a5a' }}>Developer</div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 56px', alignItems: 'center', justifyContent: 'space-between', color: '#6a6a6a', fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em' }}>
            {clients.map((c) => <span key={c}>{c}</span>)}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import PageHero from '../components/PageHero.jsx';
import Marquee from '../components/Marquee.jsx';
import Footer from '../components/Footer.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

// usePageMeta({
//   title: 'About Creacust | Software Developer in Uganda',
//   description: 'Meet the person behind Creacust and how we build software for local businesses.',
//   path: '/about',
// });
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

const arrow = (stroke) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

const checks = ['Inspired ideas that sell', 'Creativity that drives results'];

const stats = [
  ['12', '+', 'Years in design'],
  ['10', 'M', 'Happy clients'],
  ['35', 'K', 'Projects done'],
];

const services = [
  {
    title: 'Websites & Web Apps',
    text: 'From company sites to full web platforms, we build things that load fast, look sharp on a phone and are easy for your team to update.',
    icon: (<><path d="M6 20l24-10v28L6 28z" /><path d="M12 28l3 11h6l-3-9M36 17c3 1.5 5 4 5 7s-2 5.5-5 7" /></>),
  },
  {
    title: 'Mobile Apps',
    text: 'Apps for Android and iPhone that make it simple for your customers to order, book and pay from wherever they are.',
    icon: (<><rect x="5" y="9" width="38" height="30" rx="3" /><path d="M14 30l6-12 4 8 3-5 7 9M14 16h8" /></>),
  },
  {
    title: 'Custom Business Software',
    text: 'If a spreadsheet or an off-the-shelf tool no longer fits how you work, we build a system made for your process.',
    icon: (<><path d="M12 6h18l8 8v28H12z" /><path d="M30 6v8h8M18 22h14M18 29h14M18 36h8" /></>),
  },
  {
    title: 'Automation & Digitisation',
    text: 'We move paper-based and manual routines onto simple digital tools, so your team spends less time on admin.',
    icon: (<><rect x="5" y="8" width="38" height="26" rx="3" /><path d="M5 16h38M17 42h14M24 34v8M11 12h.01M16 12h.01" /></>),
  },
  {
    title: 'Security & Data Protection',
    text: 'We check your systems for weak points, fix them, and set up the safeguards that keep customer data safe.   ',
    icon: (<><rect x="5" y="8" width="38" height="26" rx="3" /><path d="M5 16h38M17 42h14M24 34v8M11 12h.01M16 12h.01" /></>),
  },
];

const team = [
  ['Team member 1', '#8ec6e0', '#0b2733'],
  ['Team member 2', '#e8c21a', '#3a2f00'],
  ['Team member 3', '#f0a21a', '#3a2400'],
  ['Team member 4', '#e0446e', '#3a0716'],
];

const clients = ['Northwind', 'Lumen&Co', 'Altura', 'Orbital', 'Kestrel', 'Vantage'];

const faqs = [
  ['1. Why choose us for Creacust?', 'We pair a small senior team with a repeatable process, so you get considered design and clear communication from the first call to launch.'],
  ['2. What are your terms and conditions?', 'Every project starts with a written scope, a fixed timeline and milestone payments. Changes outside the scope are quoted before any work begins.'],
  ['3. Prioritize the features your customers need?', 'We start from user research and analytics, then rank features by the value they give your customers and the effort they take to build.'],
  ['4. How to purchase extended licence of this product?', 'Choose a plan on the services page or get in touch, and we will send the licence terms and an invoice within one working day.'],
  ['5. How to manage your own dashboard?', 'Each client gets a simple dashboard to track progress, approve work and download files. We walk you through it on day one.'],
];

export default function About() {
  const [open, setOpen] = useState(0);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#000', color: '#fff' }}>
      <Nav />
      <PageHero title="About Us" />

      {/* Intro */}
      <section style={{ maxWidth: 1320, margin: '0 auto', padding: '96px 32px 40px', display: 'flex', flexWrap: 'wrap', gap: '48px 72px', alignItems: 'center' }}>
        <Picture
  src="/images/office-team.jpg"
  alt="The creacust team working together"
  label="Photo: team working together"
  bg="linear-gradient(160deg,#d9a24a,#7b4b2e)"
  fg="#2b1a08"
  style={{ flex: '1 1 min(400px, 100%)', aspectRatio: '1 / 1.02', maxWidth: 600, width: '100%', borderRadius: 20 }}
/>
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <h2 style={{ margin: 0, fontSize: 56, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.08 }}>
            Innovating minds are discovering a better future!
          </h2>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: '#a1a1a1', maxWidth: 520 }}>
            Based in San Francisco, we’re a digital products design and development studio that’s passionate about the high applicability of digital experiences.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 520 }}>
            {checks.map((text, i) => (
              <div key={text}
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 0', borderTop: '1px solid #262626', borderBottom: i === checks.length - 1 ? '1px solid #262626' : undefined, fontSize: 19, fontWeight: 500 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9DEB00" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 12.5l3 3 5-6" />
                </svg>
                {text}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Link to="/services" style={pill}>Learn more</Link>
            <Link to="/services" aria-label="Learn more"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', background: '#9DEB00' }}>
              {arrow('#000')}
            </Link>
          </div>
        </div>
      </section>

      {/* About + stats */}
      <section style={{ maxWidth: 1376, margin: '56px auto 0', padding: '0 24px' }}>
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

      {/* Services */}
      <section style={{ maxWidth: 1320, margin: '0 auto', padding: '104px 32px 96px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <span style={{ alignSelf: 'flex-start', padding: '7px 16px', border: '1px solid #3a3a3a', borderRadius: 999, fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase' }}>
              Our services
            </span>
            <h2 style={{ margin: 0, fontSize: 44, fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Explore Our Standout<br />Features Services
            </h2>
          </div>
          <Link to="/services"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 104, height: 104, borderRadius: '50%', background: '#fff', color: '#000', textAlign: 'center', fontSize: 14, fontWeight: 700, lineHeight: 1.25 }}>
            View All<br />Services
          </Link>
        </div>
        <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 16 }}>
          {services.map((s) => (
            <Link key={s.title} to="/services" className="ix-sv"
              style={{ border: '1px solid #262626', borderRadius: 14, padding: '32px 26px', display: 'flex', flexDirection: 'column', gap: 18, color: '#fff', background: '#0a0a0a' }}>
              <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="#9DEB00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {s.icon}
              </svg>
              <div style={{ fontSize: 22, fontWeight: 500 }}>{s.title}</div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: '#a1a1a1' }}>{s.text}</p>
              <div style={{ marginTop: 'auto', fontSize: 13, fontWeight: 700 }}>Read more ↗</div>
            </Link>
          ))}
        </div>
      </section>

      <Marquee />

      {/* Team */}
      {/* <section style={{ maxWidth: 1376, margin: '96px auto 0', padding: '0 24px' }}>
        <div style={{ background: '#fff', color: '#0a0a0a', borderRadius: 28, padding: '72px 48px 64px', display: 'flex', flexDirection: 'column', gap: 64 }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
            <span style={tag}>Our expertise</span>
            <h2 style={{ margin: 0, maxWidth: 520, fontSize: 40, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              Meet our team and get more experience about world!
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 20 }}>
            {team.map(([name, bg, fg]) => (
              <div key={name} style={{ aspectRatio: '3 / 4', borderRadius: 16, background: bg, fontSize: 12, fontWeight: 700, color: fg, padding: 14, boxSizing: 'border-box' }}>
                {name}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px 48px', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ margin: 0, maxWidth: 420, fontSize: 34, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              Our global network of top-tier agencies!
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Link to="/contact" style={pill}>Let’s work together</Link>
              <Link to="/contact" aria-label="Let’s work together"
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', background: '#000' }}>
                {arrow('#9DEB00')}
              </Link>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 56px', alignItems: 'center', justifyContent: 'space-between', color: '#6a6a6a', fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em' }}>
            {clients.map((c) => <span key={c}>{c}</span>)}
          </div>
        </div>
      </section> */}
      <section style={{ maxWidth: 1376, margin: 'clamp(64px, 8vw, 96px) auto 0', padding: '0 clamp(12px, 2vw, 24px)' }}>
  <div style={{ background: '#fff', color: '#0a0a0a', borderRadius: 28, padding: 'clamp(40px, 6vw, 72px) clamp(20px, 4vw, 48px)', display: 'flex', flexWrap: 'wrap', gap: '40px clamp(32px, 6vw, 72px)', alignItems: 'center' }}>
    <Picture
      src="/images/founder.jpg"
      alt="Founder of creacust"
      label="Your photo"
      bg="#8ec6e0"
      fg="#0b2733"
      pad={14}
      style={{ flex: '1 1 min(320px, 100%)', maxWidth: 420, width: '100%', aspectRatio: '3 / 4', borderRadius: 16 }}
    />
    <div style={{ flex: '1 1 min(380px, 100%)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 24 }}>
      <span style={tag}>Meet the founder</span>
      <h2 style={{ margin: 0, fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
        Hi, I’m Sserunjogi Abdul Swabul. I build software for businesses in Uganda.
      </h2>
      <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: '#3d3d3d', maxWidth: 520 }}>
        Creacust is a one-person studio, so when you work with us you deal directly with the person building your project, from the first call to launch and after. I take on a limited number of projects at a time, so each one gets proper attention.
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Link to="/contact" style={pill}>Let’s work together</Link>
        <Link to="/contact" aria-label="Let’s work together"
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', background: '#000' }}>
          {arrow('#9DEB00')}
        </Link>
      </div>
    </div>
  </div>
</section>

      {/* FAQ */}
      <section style={{ maxWidth: 880, margin: '0 auto', padding: '120px 32px' }}>
        <h2 style={{ margin: '0 0 48px', textAlign: 'center', fontSize: 40, fontWeight: 400, letterSpacing: '-0.02em' }}>
          Frequently asked questions
        </h2>
        <div style={{ borderTop: '1px solid #262626' }}>
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} style={{ borderBottom: '1px solid #262626' }}>
                <h3 style={{ margin: 0 }}>
                  <button type="button" className="ix-q" aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    style={{ all: 'unset', boxSizing: 'border-box', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, padding: '22px 0', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 500, color: '#fff' }}>
                    <span>{q}</span>
                    <span aria-hidden="true" style={{ fontSize: 26, fontWeight: 300, lineHeight: 1, color: '#9DEB00' }}>{isOpen ? '–' : '+'}</span>
                  </button>
                </h3>
                {isOpen && (
                  <p style={{ margin: 0, padding: '0 48px 24px 0', fontSize: 15, lineHeight: 1.65, color: '#b0b0b0' }}>{a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
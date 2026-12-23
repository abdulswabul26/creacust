import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import PageHero from '../components/PageHero.jsx';
import Marquee from '../components/Marquee.jsx';
import Footer from '../components/Footer.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
// usePageMeta({
//   title: 'Services | Web, Mobile & Custom Software | Creacust',
//   description: 'Websites, mobile apps, custom business software, automation, security and cloud hosting.',
//   path: '/services',
// });

const services = [
  {
    title: 'Websites & Web Apps',
    text: 'From company sites to full web platforms, we build things that load fast, look sharp on a phone and are easy for your team to update.',
    items: ['Business websites', 'Web portals & dashboards', 'Online stores'],
  },
  {
    title: 'Mobile Apps',
    text: 'Apps for Android and iPhone that make it simple for your customers to order, book and pay from wherever they are.',
    items: ['Android & iOS', 'Mobile money payments', 'Push notifications'],
  },
  {
    title: 'Custom Business Software',
    text: 'If a spreadsheet or an off-the-shelf tool no longer fits how you work, we build a system made for your process.',
    items: ['Inventory & sales systems', 'Booking & scheduling', 'Reports & analytics'],
  },
  {
    title: 'Automation & Digitisation',
    text: 'We move paper-based and manual routines onto simple digital tools, so your team spends less time on admin.',
    items: ['Replace manual records', 'Connect your existing tools', 'Staff training'],
  },
  {
    title: 'Security & Data Protection',
    text: 'We check your systems for weak points, fix them, and set up the safeguards that keep customer data safe.',
    items: ['Security reviews', 'Access control', 'Backups & recovery'],
  },
  {
    title: 'Cloud & Hosting',
    text: 'Reliable hosting and cloud setup, sized to what you need so you don’t pay for more than you use.',
    items: ['Hosting & domains', 'Moving to the cloud', 'Cost-aware setup'],
  },
];

const check = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9DEB00" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 12.5l3 3 5-6" />
  </svg>
);

export default function Services() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#000', color: '#fff' }}>
      <Nav />
      <PageHero title="Services" />

      <section style={{ maxWidth: 1320, margin: '0 auto', padding: '96px 32px' }}>
        <div style={{ borderTop: '1px solid #262626' }}>
          {services.map((s, i) => (
            <div key={s.title}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 48px', padding: '48px 0', borderBottom: '1px solid #262626' }}>
              <span style={{ width: 32, fontSize: 12, color: '#a1a1a1', paddingTop: 14 }}>{String(i + 1).padStart(2, '0')}</span>
              <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h2 style={{ margin: 0, fontSize: 44, fontWeight: 300, letterSpacing: '-0.02em' }}>{s.title}</h2>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: '#a1a1a1', maxWidth: 460 }}>{s.text}</p>
              </div>
              <ul style={{ flex: '1 1 340px', margin: 0, padding: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '16px 32px', alignContent: 'start' }}>
                {s.items.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, fontWeight: 500 }}>
                    {check}{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 72, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '28px 48px' }}>
          <h3 style={{ margin: 0, maxWidth: 520, fontSize: 34, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
            Not sure which service fits? Let’s talk it through.
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Link to="/contact"
              style={{ display: 'inline-flex', alignItems: 'center', height: 48, padding: '0 26px', borderRadius: 999, background: '#9DEB00', color: '#000', fontSize: 13, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' }}>
              Get a quote
            </Link>
            <Link to="/contact" aria-label="Get a quote"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', background: '#9DEB00' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
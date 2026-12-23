import { Link } from 'react-router-dom';
import Marquee from './Marquee.jsx';

// TODO: replace these placeholders with creacust's real details
const CONTACT = {
  email: 'admin@creacust.com',
  phone: '+256 779 699 176',
  phoneLink: '+256779699176',
  address: ['Kampala,', 'Uganda'],
};

// TODO: replace each href with the real profile link
const socials = [
  ['LinkedIn', 'https://www.linkedin.com/'],
  ['GitHub', 'https://github.com/'],
  ['Twitter', 'https://x.com/'],
  ['WhatsApp', 'https://wa.me/+256744305753'],
];

const label = { fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#a1a1a1' };
const big = { color: '#fff', fontSize: 'clamp(18px, 2.4vw, 22px)', fontWeight: 500, overflowWrap: 'anywhere' };

export default function Footer() {
  return (
    <footer style={{ background: '#000', color: '#fff' }}>
      <Marquee />

      <div style={{ maxWidth: 1320, margin: '0 auto', padding: 'clamp(48px, 7vw, 72px) clamp(20px, 4vw, 32px) clamp(56px, 8vw, 80px)', display: 'flex', flexWrap: 'wrap', gap: '48px 64px', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 min(320px, 100%)', display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.02 }}>
            Let’s Work Together
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Link to="/contact"
              style={{ display: 'inline-flex', alignItems: 'center', height: 48, padding: '0 26px', borderRadius: 999, background: '#9DEB00', color: '#000', fontSize: 13, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' }}>
              Start your new project
            </Link>
            <Link to="/contact" aria-label="Start your new project"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', background: '#9DEB00' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </Link>
          </div>
        </div>

        <div style={{ flex: '1 1 min(280px, 100%)', display: 'flex', flexDirection: 'column', gap: 30 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={label}>Send us email</div>
            <a href={`mailto:${CONTACT.email}`} style={big}>{CONTACT.email}</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={label}>Call or WhatsApp</div>
            <a href={`tel:${CONTACT.phoneLink}`} style={big}>{CONTACT.phone}</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={label}>Visit our location</div>
            <div style={{ ...big, lineHeight: 1.4 }}>
              {CONTACT.address.map((line, i) => (
                <span key={line}>{line}{i < CONTACT.address.length - 1 && <br />}</span>
              ))}
            </div>
          </div>
        </div>

        <nav aria-label="Social" style={{ flex: '1 1 min(280px, 100%)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {socials.map(([name, href]) => (
            <a key={name} className="ix-s" href={href}
              target={href === '#' ? undefined : '_blank'} rel="noreferrer"
              style={{ color: '#8f8f8f', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 500, lineHeight: 1.1, textTransform: 'uppercase' }}>
              {name}
            </a>
          ))}
        </nav>
      </div>

      <div style={{ borderTop: '1px solid #1f1f1f' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '28px clamp(20px, 4vw, 32px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1 }}>
            CREA<span style={{ color: '#9DEB00' }}>CUST</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 500, color: '#a1a1a1' }}>
            © {new Date().getFullYear()} Creacust. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
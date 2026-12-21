import { Link } from 'react-router-dom';
import ArrowButton from '../components/ArrowButton.jsx';   // in pages
import Tag from '../components/Tag.jsx';
import Marquee from './Marquee.jsx';

const socials = ['Facebook', 'Dribble', 'Instagram', 'Twitter'];

const label = { fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#a1a1a1' };
const big = { color: '#fff', fontSize: 22, fontWeight: 500 };

export default function Footer() {
  return (
    <footer style={{ background: '#000', color: '#fff' }}>
      <Marquee />

      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '72px 32px 80px', display: 'flex', flexWrap: 'wrap', gap: '48px 64px', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div style={{ fontSize: 64, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.02 }}>Let’s Work Together</div>
          <ArrowButton to="/contact">Start your new project</ArrowButton>
        </div>

        <div style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', gap: 30 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={label}>Send us email</div>
            <a href="mailto:info@example.com" style={{ ...big, textTransform: 'uppercase' }}>info@example.com</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={label}>Looking for project</div>
            <a href="tel:+15284567592" style={big}>(528) 456-7592</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={label}>Visit our location</div>
            <div style={{ ...big, lineHeight: 1.4, textTransform: 'uppercase' }}>
              410 Sandtown,<br />California 94001,<br />USA
            </div>
          </div>
        </div>

        <nav aria-label="Social" style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {socials.map((name) => (
            <a key={name} className="ix-s" href="#"
              style={{ color: '#8f8f8f', fontSize: 44, fontWeight: 500, lineHeight: 1.1, textTransform: 'uppercase' }}>
              {name}
            </a>
          ))}
        </nav>
      </div>

      <div style={{ borderTop: '1px solid #1f1f1f' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '28px 32px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1 }}>
            INDEV<span style={{ color: '#9DEB00' }}>O</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 500, color: '#a1a1a1' }}>© 2026 Creacust. Made with passion.</div>
        </div>
      </div>
    </footer>
  );
}
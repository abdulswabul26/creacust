import { useState } from 'react';
import Nav from '../components/Nav.jsx';
import PageHero from '../components/PageHero.jsx';
import Footer from '../components/Footer.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
// usePageMeta({
//   title: 'Contact Creacust | Get a Quote',
//   description: 'Tell us about your project and get a quote for your website, app or software.',
//   path: '/contact',
// });


const serviceOptions = ['Websites & Web Apps', 'Mobile Apps', 'Custom Business Software', 'Automation & Digitisation', 'Security & Data Protection', 'Cloud & Hosting'];

const label = { fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#a1a1a1' };
const big = { color: '#fff', fontSize: 22, fontWeight: 500 };

const field = {
  width: '100%', boxSizing: 'border-box', padding: '16px 18px', borderRadius: 12,
  border: '1px solid #3a3a3a', background: '#0a0a0a', color: '#fff',
  fontFamily: "'DM Sans', sans-serif", fontSize: 15,
};

const empty = { name: '', email: '', service: serviceOptions[0], message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email.';
    if (form.message.trim().length < 10) next.message = 'Please write at least 10 characters.';
    setErrors(next);
    if (Object.keys(next).length === 0) {
      // TODO: send `form` to your backend or a form service here
      console.log('Form submitted:', form);
      setSent(true);
    }
  };

  const reset = () => { setForm(empty); setErrors({}); setSent(false); };

  const errorText = (key) =>
    errors[key] ? <div id={`${key}-error`} role="alert" style={{ marginTop: 6, fontSize: 13, color: '#ff6b6b' }}>{errors[key]}</div> : null;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#000', color: '#fff' }}>
      <Nav />
      <PageHero title="Contact" />

      <section style={{ maxWidth: 1320, margin: '0 auto', padding: '96px 32px', display: 'flex', flexWrap: 'wrap', gap: '56px 72px', alignItems: 'flex-start' }}>
        {/* Details */}
        <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 36 }}>
          <h2 style={{ margin: 0, fontSize: 52, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.08 }}>
            Tell us about your project
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={label}>Send us email</div>
            <a href="mailto:info@example.com" style={{ ...big, textTransform: 'uppercase' }}>admin@creacust.com</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={label}>Looking for project</div>
            <a href="tel:+256779699176" style={big}>(256) 779-699176</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={label}>Visit our location</div>
            <div style={{ ...big, lineHeight: 1.4, textTransform: 'uppercase' }}>
              City Centre,<br /> Kampala,<br />Uganda
            </div>
          </div>
        </div>

        {/* Form */}
        <div style={{ flex: '1 1 440px', background: '#fff', color: '#0a0a0a', borderRadius: 28, padding: '48px 40px', boxSizing: 'border-box' }}>
          {sent ? (
            <div role="status" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 20 }}>
              <span style={{ display: 'inline-block', padding: '7px 16px', borderRadius: 999, background: '#000', color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', boxShadow: 'inset 0 -3px 0 #9DEB00' }}>
                Message sent
              </span>
              <h3 style={{ margin: 0, fontSize: 34, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                Thank you, {form.name.trim()}!
              </h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: '#5a5a5a' }}>
                We’ve received your message and will get back to you at {form.email} soon.
              </p>
              <button type="button" onClick={reset}
                style={{ height: 48, padding: '0 26px', borderRadius: 999, border: 0, cursor: 'pointer', background: '#9DEB00', color: '#000', fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' }}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <label htmlFor="name" style={{ ...label, color: '#5a5a5a' }}>Your name</label>
                <input id="name" value={form.name} onChange={update('name')} autoComplete="name"
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined}
                  style={{ ...field, marginTop: 8, background: '#f6f6f6', color: '#0a0a0a', border: errors.name ? '1px solid #ff6b6b' : '1px solid #e4e4e4' }} />
                {errorText('name')}
              </div>
              <div>
                <label htmlFor="email" style={{ ...label, color: '#5a5a5a' }}>Email</label>
                <input id="email" type="email" value={form.email} onChange={update('email')} autoComplete="email"
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined}
                  style={{ ...field, marginTop: 8, background: '#f6f6f6', color: '#0a0a0a', border: errors.email ? '1px solid #ff6b6b' : '1px solid #e4e4e4' }} />
                {errorText('email')}
              </div>
              <div>
                <label htmlFor="service" style={{ ...label, color: '#5a5a5a' }}>Service</label>
                <select id="service" value={form.service} onChange={update('service')}
                  style={{ ...field, marginTop: 8, background: '#f6f6f6', color: '#0a0a0a', border: '1px solid #e4e4e4' }}>
                  {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="message" style={{ ...label, color: '#5a5a5a' }}>Message</label>
                <textarea id="message" rows={5} value={form.message} onChange={update('message')}
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined}
                  style={{ ...field, marginTop: 8, resize: 'vertical', background: '#f6f6f6', color: '#0a0a0a', border: errors.message ? '1px solid #ff6b6b' : '1px solid #e4e4e4' }} />
                {errorText('message')}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button type="submit"
                  style={{ height: 48, padding: '0 26px', borderRadius: 999, border: 0, cursor: 'pointer', background: '#9DEB00', color: '#000', fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' }}>
                  Send message
                </button>
                <span aria-hidden="true"
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', background: '#000' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9DEB00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
                </span>
              </div>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
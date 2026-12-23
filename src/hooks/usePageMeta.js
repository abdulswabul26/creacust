import { useEffect } from 'react';

const SITE = 'https://www.creacust.com';

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) { el = create(); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}

export default function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    const url = SITE + path;
    document.title = title;

    const meta = (name, value, isProp = false) => {
      const key = isProp ? 'property' : 'name';
      setTag(`meta[${key}="${name}"]`, () => {
        const m = document.createElement('meta');
        m.setAttribute(key, name);
        return m;
      }, 'content', value);
    };

    meta('description', description);
    meta('og:title', title, true);
    meta('og:description', description, true);
    meta('og:url', url, true);
    meta('twitter:title', title);
    meta('twitter:description', description);
    setTag('link[rel="canonical"]', () => {
      const l = document.createElement('link');
      l.setAttribute('rel', 'canonical');
      return l;
    }, 'href', url);
  }, [title, description, path]);
}
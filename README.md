# Creacust Agency Website

A five-page marketing site for thE Creacust creative agency, built with **React**, **Vite** and **React Router**. It was converted by hand from a design-tool export (`.dc.html` files) into standard React components.

## Tech stack

- React 18
- Vite
- React Router (`react-router-dom`)
- Plain inline styles plus a small `styles.css` for fonts, resets, hover states and animations
- Font: DM Sans (loaded from Google Fonts in `styles.css`)

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build into dist/
npm run preview   # preview the production build locally
```

## Environment variables

Create a `.env` file in the project root:

```
VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx
```

| Variable | Purpose |
|---|---|
| `VITE_FORM_ENDPOINT` | Formspree URL that receives contact form submissions |

Vite only exposes variables that start with `VITE_`, and it reads `.env` at startup, so restart `npm run dev` after changing it. Do not commit `.env`. When deploying, set the same variable in your host's environment settings.

## Project structure

```
Creacust/
├── index.html
├── package.json
├── vite.config.js
├── .env                      (not committed)
├── public/
│   └── images/               (photos, served from /images/...)
└── src/
    ├── main.jsx              (mounts the app inside <BrowserRouter>)
    ├── App.jsx               (route table)
    ├── styles.css            (font, reset, hover rules, marquee animation)
    ├── components/
    │   ├── Nav.jsx           (top bar; highlights the current route)
    │   ├── Footer.jsx        (contact block, social links, includes Marquee)
    │   ├── Marquee.jsx       (animated text bands)
    │   ├── PageHero.jsx      (page title + breadcrumb; takes a `title` prop)
    │   ├── ArrowButton.jsx   (green pill button with round arrow)
    │   ├── Tag.jsx           (small label pill: "dark" or "outline")
    │   ├── Picture.jsx       (image with colored-placeholder fallback)
    │   └── ScrollToTop.jsx   (scrolls to top on route change)
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Services.jsx
        ├── Portfolio.jsx
        ├── Contact.jsx
        └── NotFound.jsx
```

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/about` | About (includes the FAQ accordion) |
| `/services` | Services |
| `/portfolio` | Portfolio (with category filter) |
| `/contact` | Contact (form) |
| `*` | 404 page |

## Shared components

- **`ArrowButton`**: `<ArrowButton to="/contact">Get a quote</ArrowButton>`. Use `circle="dark"` for the black-circle version on white cards.
- **`Tag`**: `<Tag>About us</Tag>` (dark pill on white cards) or `<Tag variant="outline">Our services</Tag>` (on the black background).
- **`Picture`**: `<Picture src="/images/team-1.jpg" alt="..." label="..." bg="#8ec6e0" fg="#0b2733" style={{ ... }} />`. If the image is missing or fails to load, the colored placeholder is shown instead.
- **`PageHero`**: `<PageHero title="Services" />`.

## Images

Put images in `public/images/`. Use lowercase file names, because many hosts are case-sensitive.

| File | Used for | Suggested size |
|---|---|---|
| `hero.jpg` | Home hero background | 1920×1080 |
| `about-team.jpg` | About intro photo | 1200×1224 |
| `team-1.jpg` to `team-4.jpg` | About team cards | 900×1200 |
| `project-1.jpg` to `project-6.jpg` | Home and Portfolio cards | 1200×1200 |
| `aria-joey.jpg` | Testimonial avatar | 200×200 |

Keep files small (JPG or WebP, ideally under about 300 KB each).

## Design tokens

| Token | Value |
|---|---|
| Accent (lime) | `#9DEB00` |
| Background | `#000` |
| Light card | `#fff` with text `#0a0a0a` |
| Muted text | `#a1a1a1` |
| Borders | `#262626` (dark), `#e4e4e4` (light) |
| Font | DM Sans, weights 300 to 800 |

## Styling notes

Most styling is inline. `src/styles.css` holds only what inline styles cannot do:

| Class | Effect |
|---|---|
| `.nl` | Nav link hover color |
| `.ix-s` | Footer social link hover |
| `.ix-c` | Breadcrumb link hover |
| `.ix-sv` | Service card border hover (About) |
| `.ix-q` | FAQ question hover |
| `.ix-row`, `.ix-name` | Home service row hover |
| `.ix-card`, `.ix-ttl` | Project card title hover |
| `.ix-a`, `.ix-b` | Marquee animations (respect reduced motion) |

## Conventions

- Folder names are lowercase (`components`, `pages`) so imports match on case-sensitive systems.
- Repeated lists (services, FAQ, team, projects) are data arrays at the top of each page; edit the text there.

## Deployment

1. Run `npm run build`; the output is in `dist/`.
2. Upload `dist/` to a static host (Netlify, Vercel, Cloudflare Pages, etc.).
3. Set `VITE_FORM_ENDPOINT` in the host's environment settings.
4. Because this is a single-page app, configure the host to serve `index.html` for all paths. Otherwise opening `/about` directly returns a 404. On Netlify, add `public/_redirects` containing:

   ```
   /*  /index.html  200
   ```

   Vercel and Cloudflare Pages have equivalent rewrite settings.

## Known placeholders and to-do

- Contact details in the Footer and Contact page (`info@example.com`, phone, address) are placeholders.
- Services, Portfolio and Contact pages were designed new in the same style; their copy is placeholder text.
- Social links in the Footer point to `#`.
- Home hero arrow buttons are decorative; the slider is not built yet.
- Portfolio cards do not open a detail page yet.
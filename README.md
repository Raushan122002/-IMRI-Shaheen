# IMRI Shaheen Hospital

A premium, fully responsive multi-page website for **IMRI Shaheen Hospital** — a multi-speciality hospital in New Azimabad Colony, Patna, Bihar.

Built with **React 18**, **Vite 5**, **Tailwind CSS 3** and **Framer Motion**.

![Tech](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-646cff) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8) ![License](https://img.shields.io/badge/License-MIT-green)

---

## Features

- **5 pages** — Home, About, Services, Doctors, Contact
- **Luxury design system** — Fraunces serif display type, champagne-gold + deep-ink + cream palette
- **Cinematic hero** — parallax, animated gradient text, floating glass cards, scroll cue
- **Interactive sections** — animated counters, testimonial slider, gallery lightbox, FAQ accordion, marquee strip
- **Micro-interactions** — cursor-follow glow cards, shine-sweep buttons, page transitions, branded preloader
- **Appointment form** — sends requests directly to the hospital's WhatsApp (no backend needed)
- **100% responsive** — optimized from 320px phones to 4K desktop
- **Accessible** — semantic markup, ARIA labels, keyboard focus states

## Live Demo

> Hosted with GitHub Pages

## Pages

| Route        | Description                                 |
| ------------ | ------------------------------------------- |
| `/`          | Home — hero, specialities, doctors, gallery |
| `/about`     | Our story, values, timeline                 |
| `/services`  | Departments & detailed service pages        |
| `/doctors`   | Meet the medical team                       |
| `/contact`   | Appointment form, map, contact details      |

## Getting Started

```bash
npm install
npm run dev        # start dev server on http://localhost:5173
```

### Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deploying to GitHub Pages

1. **Push** this repository to GitHub.
2. Go to **Settings → Pages** in your repo.
3. Under **Build and deployment → Source**, select **GitHub Actions** (or **Deploy from a branch** with `gh-pages`).
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

> The project uses **HashRouter**, so all routes work correctly on GitHub Pages (no 404 on refresh).

## Hospital Details

- **Address:** Shaheen House Street, New Azimabad Colony, Sandalpur, Patna, Bihar 800006
- **Phone:** +91 70336 87406
- **Hours:** Open 24 Hours · All 7 Days
- **Rating:** 4.9/5 from 106+ Google reviews

## Project Structure

```
├── public/               # static assets (favicon)
├── src/
│   ├── components/       # reusable UI components
│   ├── data/site.js      # all hospital content (edit this!)
│   └── pages/            # page components
├── index.html
├── vite.config.js
└── tailwind.config.js
```

## License

MIT

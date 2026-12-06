# Portfolio — Mukhammadamin Khakimov

An editorial portfolio built with React, React Router and Vite.

**Live:** https://muxammadamin007.github.io/Portfolio/

## Pages

- `/` — index: hero, student card, vitals, contents and selected work
- `/about` — profile, education, toolkit, timeline and principles
- `/projects` — filterable featured work plus a 26-repository GitHub archive
- `/projects/:id` — project detail pages rendered from the data layer
- `/contact` — controlled contact form with validation
- `*` — 404 page

## Design

Warm ink background, bone text, lavender accent and an oversized Instrument
Serif display face. Hairline rules, numbered navigation and a `⌘K` / `Ctrl+K`
command palette that navigates to any page or project.

## Stack

- React 19
- React Router 7 (`HashRouter`, so deep links work on GitHub Pages)
- Vite
- Plain CSS with custom properties, no UI framework

## Data

All content lives in [`src/data.js`](src/data.js): profile, stats, principles,
education, timeline, skills, six featured projects and the full GitHub archive.
Components read from it; nothing is hardcoded in the markup.

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

The site is deployed to GitHub Pages by the workflow in
`.github/workflows/deploy.yaml` on every push to `main`.

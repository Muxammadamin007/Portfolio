# Portfolio — Mukhammadamin Khakimov

An editorial portfolio built with React, React Router and Vite.

**Live:** https://muxammadamin007.github.io/Portfolio/

## Pages

- `/` — index: hero, student card, vitals, contents and selected work
- `/about` — live GitHub profile (avatar, bio, followers) plus education,
  toolkit, timeline and principles
- `/projects` — repository archive fetched from the GitHub REST API, with a
  language filter
- `/projects/:name` — repository metadata, topics and the last three commits
- `/contact` — controlled contact form with validation
- `*` — 404 page

## GitHub API — Week 14.1

The archive and profile are not hardcoded:

- `src/hooks/useFetch.js` returns `{ data, loading, error, reload }`, checks
  `res.ok`, handles `204 No Content`, aborts stale requests with
  `AbortController`, and caches successful responses for five minutes.
- `src/config.js` holds the account, endpoints and language order.
- `/projects` calls `users/:username/repos?sort=updated&per_page=100` and
  filters with `useState` + `.filter()`. Every language button shows a live
  count.
- `/projects/:name` calls `/repos/:username/:name` and
  `/repos/:username/:name/commits?per_page=3`, then renders the spec strip,
  topics, facts and commit list.
- `/about` calls `/users/:username` and fills the profile sheet with the API
  avatar, name, bio, follower counts and profile facts.
- Loading, error, rate-limit and empty states are shared components in
  `src/components/FetchStatus.jsx`.

No token is used. The public API allows 60 requests per hour per address, so
results are cached in memory for five minutes and every error state offers a
retry.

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

Editorial content lives in [`src/data.js`](src/data.js): profile copy, stats,
principles, education, timeline, skills and six curated featured projects.
Repository names, descriptions, stars, languages and commit history come from
the GitHub API at runtime; the archive notes in `data.js` act as friendly
fallbacks when a repository has no GitHub description.

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

The site is deployed to GitHub Pages by the workflow in
`.github/workflows/deploy.yaml` on every push to `main`.

# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

Junwei Zhang's personal site: one English-only page plus a small blog, built with Next.js 15
(`output: 'export'`) and Tailwind, deployed to GitHub Pages by `.github/workflows/site.yml`.

- `next-site/src/app/content.ts` — all home page copy. Change text here, not in `page.tsx`.
- `next-site/src/app/page.tsx` — server component; reads `public/scholar-metadata.json` at build time.
- `next-site/src/app/globals.css` — color tokens (`--bg`, `--fg`, `--muted`, …) with a dark-mode variant;
  Tailwind maps `bg`, `fg`, `muted`, `faint`, `line`, `card`, `accent` to them.
- `next-site/scripts/update-scholar-metrics.js` — Scholar scraper (Puppeteer, HTTP fallback). It must
  extract the "All" column, not "Since 20XX". Writes only `next-site/public/scholar-metadata.json`.

## Deployment

- Pages source is **GitHub Actions**; never commit build output (`out/`, `_next/`, HTML) to the repo.
- `site.yml` deploys on every push to `master` and daily at 06:00 UTC. The daily run scrapes Scholar
  and commits the metadata JSON only when a number changed.

## Writing style

The audience is international and mostly English-speaking. Keep copy plain, specific, and native:
no marketing words ("pioneering", "cutting-edge", "elite"), no Chinese text, no claims that aren't
verifiable. Stanford CS master's: intentionally not shown until confirmed.

## Commands (from `next-site/`)

```bash
npm run dev
npm run build
npm run update-scholar   # scrape Scholar locally
```

The repo lives on an exFAT drive: don't `npm install` there (1 MB clusters make node_modules huge,
and macOS litters `._*` files). Build in a copy on an APFS disk instead.

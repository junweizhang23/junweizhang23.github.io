# junweizhang23.github.io

Source for [junweizhang23.github.io](https://junweizhang23.github.io/), Junwei Zhang's personal site.

A single-page Next.js static export. GitHub Actions builds it and deploys it to GitHub Pages;
no build output is committed.

## Layout

```
next-site/
  src/app/content.ts         all home page copy — edit this to update the site
  src/app/page.tsx           home page layout
  src/app/blog/, _posts/     writing (Markdown posts in _posts/)
  public/junwei.jpg          portrait
  public/scholar-metadata.json   citation numbers, refreshed daily by CI
  scripts/                   Scholar scraper, sitemap and RSS generators
.github/workflows/site.yml   build + deploy; daily Scholar refresh
```

## Develop

```bash
cd next-site
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in next-site/out/
```

## Deploy

Push to `master`. The `Build and deploy` workflow builds and publishes the site.
It also runs daily: it scrapes Google Scholar and commits
`public/scholar-metadata.json` only when a number changed, then redeploys.

Settings → Pages → Source must be set to **GitHub Actions**.

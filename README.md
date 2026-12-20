# chriserus.com

Personal site for **Krzysztof Borowiecki**. Live at [https://chriserus.com/](https://chriserus.com/). Static output is GitHub Pages compatible (`base: '/'`, custom-domain `CNAME`, `.nojekyll`).

## Stack

- [Astro](https://astro.build/) static HTML (no server runtime)
- TypeScript
- Self-hosted Inter and JetBrains Mono via Astro’s Fonts API (downloaded at build time, served from this origin; no Google Fonts runtime, no tracking)
- English at `/` plus Polish at `/pl/`
- Terminal Noir dark theme by default, optional light theme (persisted in `localStorage`)
- Tiny progressive-enhancement script for the command palette (`Cmd+K` / `Ctrl+K` / `/`) and theme toggle. The site stays fully usable without JavaScript.

## Local development

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

Dev server: `http://localhost:4321/`

```sh
npm run check   # astro check (types)
npm run build   # production files in dist/
npm run preview # serve dist locally
```

## Production build

```sh
npm run build
```

Output is plain static files in `dist/`:

- HTML pages (directory URLs with trailing slashes), including `/pl/` routes
- Self-hosted fonts under `dist/_astro/`
- `robots.txt`, `sitemap-index.xml`, `CNAME`, `.nojekyll`
- `404.html` at the site root (copied from `404/index.html` for GitHub Pages)

## GitHub Pages

This repository deploys with GitHub Actions:

1. In the GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds with `npm ci` and `npm run build`, then deploys `dist/` with `actions/deploy-pages`.
3. Custom domain: `public/CNAME` contains `chriserus.com` and is copied into `dist/CNAME` at build time. Point DNS (A/AAAA or ALIAS/ANAME, plus `www` if needed) at GitHub Pages.
4. HTTPS is provisioned by GitHub once the domain verifies.

`base` is `'/'` because the site is served on the apex domain, not a `username.github.io/repo` subpath.

## License

All rights reserved.

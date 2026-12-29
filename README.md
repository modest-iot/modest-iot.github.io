# Modest IoT website

The official Modest IoT website and documentation hub, built with Docusaurus. The site introduces the local-first ecosystem, points developers to Nano Framework getting-started material, and clearly distinguishes released software from roadmap work.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm ci
npm start
```

The development server serves the site at `http://localhost:3000`. To make a production build:

```bash
npm run build
npm run serve
```

## Content sources

Nano Framework's repository contains the canonical release materials, API sources, examples, and detailed guides. This website provides an entry point and ecosystem context; links to upstream guides are used where they remain the authoritative source.

- [Nano Framework](https://github.com/modest-iot/modest-iot-nano-framework)
- [Current ecosystem status](content/ecosystem/compatibility.md)
- [Ecosystem roadmap](content/ecosystem/roadmap.md)

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site on pushes to `main` and deploys it to GitHub Pages. In repository settings, configure **Pages → Build and deployment → Source: GitHub Actions** and grant the workflow the Pages deployment permissions. The configured public URL is `https://modest-iot.github.io`; no custom-domain claim or `CNAME` is configured here.

## Project structure

- `content/` — Docusaurus-published documentation, served at `/docs/`
- `docs/` — repository project documentation; not included in the website build
- `blog/` — journal posts
- `src/pages/` — custom landing page
- `src/css/` — build-managed site styles
- `static/assets/images/` — images served as-is
- `static/compatibility.json` — machine-readable release and roadmap snapshot
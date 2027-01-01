<p align="center">
  <img src="static/assets/images/modest-iot-umbrella-brand-logo.png" alt="Modest IoT umbrella brand logo" width="180" />
</p>

<h1 align="center">Modest IoT Website</h1>

<p align="center">
  The official Modest IoT website and documentation hub, built with Docusaurus. Explore the local-first ecosystem, find Nano Framework getting-started material, and distinguish released software from roadmap work.
</p>

<p align="center">
  <a href="https://github.com/modest-iot/modest-iot.github.io/actions/workflows/deploy.yml"><img src="https://github.com/modest-iot/modest-iot.github.io/actions/workflows/deploy.yml/badge.svg?branch=main" alt="Deploy website workflow status" /></a>
  <a href="https://github.com/modest-iot/modest-iot.github.io/tags"><img src="https://img.shields.io/github/v/tag/modest-iot/modest-iot.github.io?label=latest%20tag" alt="Latest website tag" /></a>
  <a href="LICENSE.md"><img src="https://img.shields.io/badge/License-Apache%202.0-blue.svg" alt="License: Apache 2.0" /></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white" alt="Node.js 20 or newer" /></a>
</p>

## Explore the website

- [Documentation](https://modest-iot.com/docs/intro)
- [Journal](https://modest-iot.com/blog/)
- [Ecosystem status](https://modest-iot.com/docs/ecosystem/compatibility)
- [Roadmap](https://modest-iot.com/docs/ecosystem/roadmap)

The site is available in English and Spanish; use the language selector in the navbar to switch locales.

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

To work directly on the Spanish site, run `npm start -- --locale es`. Spanish docs and blog translations live under `i18n/es/` and should be kept in sync with their English sources.

## Content sources

Nano Framework's repository contains the canonical release materials, API sources, examples, and detailed guides. This website provides an entry point and ecosystem context; links to upstream guides are used where they remain the authoritative source.

- [Nano Framework](https://github.com/modest-iot/modest-iot-nano-framework)
- [Current ecosystem status](content/ecosystem/compatibility.md)
- [Ecosystem roadmap](content/ecosystem/roadmap.md)

## Project guidance

- [Contributing](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
- [Accessibility](ACCESSIBILITY.md)
- [Report an issue](https://github.com/modest-iot/modest-iot.github.io/issues)

## Releases

See the [changelog](CHANGELOG.md) for website release history and unreleased visitor-visible changes. The maintainer checklist is in [docs/release.md](docs/release.md).

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site on pushes to `main` and deploys it to GitHub Pages. In repository settings, configure **Pages → Build and deployment → Source: GitHub Actions**, set **Custom domain** to `modest-iot.com`, and grant the workflow the Pages deployment permissions. The public URL is `https://modest-iot.com`, matching the `url` in `docusaurus.config.js`; a `CNAME` file is not required when publishing with a custom GitHub Actions workflow.

## Project structure

- `content/` — Docusaurus-published documentation, served at `/docs/`
- `docs/` — repository project documentation; not included in the website build
- `blog/` — journal posts
- `src/pages/` — custom landing page
- `src/assets/styles/` — build-managed site styles
- `static/assets/images/` — images served as-is
- `static/compatibility.json` — machine-readable release and roadmap snapshot

## License

Unless otherwise noted, original source code and documentation in this repository are licensed under the Apache License 2.0; see [LICENSE.md](LICENSE.md). Modest IoT names, logos, product marks, and other brand assets are not covered by this license. Third-party materials remain subject to their own license terms.
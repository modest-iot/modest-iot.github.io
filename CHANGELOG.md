# Changelog

Notable changes to the Modest IoT website are recorded here. Entries focus on changes visible to visitors or useful to people maintaining the site; routine dependency updates and internal edits may be omitted.

Website releases follow Semantic Versioning and are identified by `vMAJOR.MINOR.PATCH` Git tags. To keep the solo-maintainer release workflow simple, the private npm package version in `package.json` and `package-lock.json` mirrors the tag's version without the `v` prefix.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Use an `[Unreleased]` section for changes not yet published, and add dated sections when the corresponding release is prepared.

## [Unreleased]

## [1.2.0] - 2027-01-01

### Changed

- Updated the ecosystem status pages, homepage, and machine-readable snapshot to reflect the `miot` CLI `v0.1.0` preview while marking the remaining Phase 1 work as ongoing.
- Clarified that Git Flow Helper release and hotfix branch versions include the `v` prefix, while dated changelog headings omit it.
- Aligned the private npm package and lockfile versions with website release `1.2.0`.

## [1.1.0] - 2026-12-29

### Added

- Added English and Spanish localization, including locale-aware navigation and search and translated homepage, documentation, and journal content.
- Added a maintainer release guide covering Git Flow Helper release and hotfix workflows, publication, and post-release checks.

## [1.0.0] - 2026-12-29

### Added

- Launched the Docusaurus website with a responsive Modest IoT ecosystem landing page, navigation, local search, and journal.
- Published ecosystem introduction and status/roadmap pages, plus Nano Framework overview, component, benchmark, and quick-start guides.
- Added a machine-readable ecosystem compatibility snapshot and a GitHub Actions workflow to publish the site through GitHub Pages.
- Added a tag-triggered GitHub Release workflow that validates SemVer tags, uses the matching changelog section as release notes, and attaches a ZIP of the built website.
- Added the welcome journal post and author profiles for Modest IoT and Ángel Velásquez.
- Added project user stories and architecture decision records, including the Git Flow, Conventional Commits, and Semantic Versioning release process.
- Added contributor instructions, security reporting guidance, a code of conduct, an accessibility statement, and Apache-2.0 licensing for original source and documentation, with brand and third-party material exclusions.

### Changed

- Kept public documentation URLs under `/docs/` while moving Docusaurus source content to `content/` and reserving root `docs/` for repository notes.
- Applied Modest IoT umbrella and product branding, including the favicon, and aligned the site’s visual palette across light and dark themes.
- Configured the production site URL as `https://modest-iot.com` and updated the Pages build to use Node.js 24.
- Refined homepage and journal wording, headings, and links for consistency; updated the README with project, deployment, and license guidance.

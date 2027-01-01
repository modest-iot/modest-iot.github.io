# Architecture Decision Records

This file records significant decisions about the website project, including their context, alternatives, consequences, and references. Add new records below using the template; keep accepted decisions immutable and add a new record when a decision changes.

The initial accepted records document decisions already reflected in the project. Their dates indicate when the decisions were recorded here, not necessarily when implementation began.

## Overview

The decisions below describe the website's platform, content boundaries, static assets, publishing, public ecosystem information, internationalization, and release workflow.

| ADR | Decision | Status | Category |
| --- | --- | --- | --- |
| [ADR-001](#adr-001-use-docusaurus-for-the-documentation-website) | Use Docusaurus for the documentation website | Accepted | Platform |
| [ADR-002](#adr-002-separate-published-documentation-from-repository-project-notes) | Separate published documentation from repository project notes | Accepted | Content |
| [ADR-003](#adr-003-use-docusaurus-static-files-for-unchanged-assets) | Use Docusaurus static files for unchanged assets | Accepted | Assets |
| [ADR-004](#adr-004-publish-the-organization-website-through-github-actions) | Publish the organization website through GitHub Actions | Accepted | Publishing |
| [ADR-005](#adr-005-keep-upstream-nano-framework-materials-authoritative) | Keep upstream Nano Framework materials authoritative | Accepted | Documentation |
| [ADR-006](#adr-006-publish-directional-ecosystem-status-with-explicit-maturity-labels) | Publish directional ecosystem status with explicit maturity labels | Accepted | Ecosystem |
| [ADR-007](#adr-007-use-git-flow-conventional-commits-and-semantic-versioning) | Use Git Flow, Conventional Commits, and Semantic Versioning | Accepted | Workflow |
| [ADR-008](#adr-008-use-docusaurus-internationalization-for-english-and-spanish) | Use Docusaurus internationalization for English and Spanish | Accepted | Internationalization |
| [ADR-009](#adr-009-use-git-flow-helper-for-release-and-hotfix-operations) | Use Git Flow Helper for release and hotfix operations | Accepted | Workflow |
| [ADR-010](#adr-010-prefix-release-and-hotfix-branch-versions-with-v) | Prefix release and hotfix branch versions with `v` | Accepted | Workflow |
| [ADR-011](#adr-011-align-the-npm-package-version-with-website-releases) | Align the npm package version with website releases | Accepted | Workflow |

## Statuses

- **Proposed** — under discussion
- **Accepted** — approved and current
- **Superseded** — replaced by a later decision (link to its record)
- **Deprecated** — no longer recommended, with no replacement

## ADR template

Copy this section for each decision and assign the next sequential number.

### ADR-XXX: Short decision title

- **Date:** YYYY-MM-DD
- **Status:** Proposed
- **Category:** Platform, Content, Assets, Publishing, Documentation, Ecosystem, Internationalization, or Workflow

#### Context

What situation or problem requires a decision?

#### Decision

What are we choosing?

#### Alternatives considered

What other options were evaluated, and why were they not chosen?

#### Consequences

What are the benefits, trade-offs, and follow-up implications?

#### References

Which project files, external sources, or related decisions provide useful context?

## Decision records

### ADR-001: Use Docusaurus for the documentation website

- **Date:** 2026-12-29
- **Status:** Accepted
- **Category:** Platform

#### Context

The Modest IoT website needs a maintainable way to publish Markdown-based documentation, journal posts, and custom landing pages as a static site.

#### Decision

Use Docusaurus 3 with its classic preset as the site generator and documentation platform. Manage guide content as Markdown/MDX, use its docs and blog features, and keep bespoke React pages in `src/`.

#### Alternatives considered

- A hand-built site would require maintaining documentation navigation, page generation, and publishing infrastructure ourselves.
- A hosted content-management system would add a service dependency where a version-controlled, static publication workflow is sufficient.

#### Consequences

Content and site configuration remain version-controlled and the generated site can be hosted as static files. Contributors use Node.js and npm for local development and builds, and should follow Docusaurus conventions for docs, navigation, and React customizations.

#### References

- `docusaurus.config.js`
- `package.json`

### ADR-002: Separate published documentation from repository project notes

- **Date:** 2026-12-29
- **Status:** Accepted
- **Category:** Content

#### Context

The root `docs/` directory is reserved for website project notes such as ADRs, while visitors should continue to reach published guides at `/docs/`.

#### Decision

Keep Docusaurus-published documentation in `content/` and configure its route base as `/docs`. Use the repository root `docs/` for project notes that should not be part of the generated site.

#### Alternatives considered

- Keeping Docusaurus's source in root `docs/` would mix project notes with published material and risk exposing those notes as site pages.
- Changing the public route to `/content/` would expose the source-directory name and break the established `/docs/` URLs.

#### Consequences

The source directory and public URL intentionally differ. Root `docs/` is excluded from the Docusaurus build, but this repository is public, so files there are still readable on GitHub; confidential information and secrets must not be stored there.

#### References

- `docusaurus.config.js`
- `README.md`

### ADR-003: Use Docusaurus static files for unchanged assets

- **Date:** 2026-12-29
- **Status:** Accepted
- **Category:** Assets

#### Context

The site needs a predictable place for files copied unchanged to the generated website, without bypassing the build pipeline for application code and styles.

#### Decision

Use Docusaurus's existing `static/` directory for unchanged files, organized under paths such as `static/assets/images/`. Keep build-managed styles in `src/assets/styles/` and React/application code in `src/`; do not add a separate `public/` directory.

#### Alternatives considered

- An additional `public/` static directory would duplicate the role already served by Docusaurus's `static/` directory.
- Placing styles and application code among copied static files would bypass the normal bundling and processing pipeline.

#### Consequences

Static files retain their paths in the output (for example, `static/assets/images/example.png` is served at `/assets/images/example.png`). The existing `static/compatibility.json` is also published as-is. Avoid duplicate output paths and update references when static assets move.

#### References

- `static/assets/images/`
- `static/compatibility.json`
- `src/assets/styles/custom.css`

### ADR-004: Publish the organization website through GitHub Actions

- **Date:** 2026-12-29
- **Status:** Accepted
- **Category:** Publishing

#### Context

The website is published as a static site through GitHub Pages, and publication should use a repeatable build rather than relying on a developer's local output.

#### Decision

Use GitHub Actions and GitHub Pages: pushes to `main` and manual workflow dispatch build the site, upload the generated `build/` directory, and deploy that artifact. Keep Docusaurus configured with `baseUrl: '/'` and align its `url` with the actual public deployment.

#### Alternatives considered

- Publishing a committed `build/` directory would mix generated output with source and make deployment depend on manually keeping it current.
- A project-site subpath would require a different Docusaurus `baseUrl` and generated paths.

#### Consequences

Merges to `main` publish the generated site, so the build must succeed before deployment. GitHub Pages must use GitHub Actions as its source and grant the workflow the Pages deployment permissions. Files copied into `build/` are publicly served.

#### References

- `.github/workflows/deploy.yml`
- `docusaurus.config.js`

### ADR-005: Keep upstream Nano Framework materials authoritative

- **Date:** 2026-12-29
- **Status:** Accepted
- **Category:** Documentation

#### Context

The Nano Framework has its own repository containing release materials, API sources, examples, and detailed guides. Duplicating those materials on the ecosystem website could create conflicting or stale instructions.

#### Decision

Treat the Nano Framework repository and its release documentation as canonical for detailed technical guidance. Use this website as an ecosystem entry point and provide contextual guides and links where they help visitors find the authoritative materials.

#### Alternatives considered

- Copying all upstream documentation into this site would make maintainers responsible for synchronizing duplicated content.
- Directing visitors only upstream would omit the ecosystem context and orientation this website is meant to provide.

#### Consequences

The website's guides should clearly identify when upstream documentation is authoritative and keep links current. Detailed Nano Framework API documentation, examples, and release materials should not be duplicated here as competing sources of truth.

#### References

- `content/intro.md`
- `content/nano/quick-start.md`
- [Modest IoT Nano Framework](https://github.com/modest-iot/modest-iot-nano-framework)

### ADR-006: Publish directional ecosystem status with explicit maturity labels

- **Date:** 2026-12-29
- **Status:** Accepted
- **Category:** Ecosystem

#### Context

Visitors need to distinguish released products from planned work. The roadmap is public-facing and can help set expectations, but planned work and phase windows are not release commitments.

#### Decision

Publish a high-level ecosystem status page and roadmap that clearly label released and roadmap products, describe phase windows as directional, and distinguish product status from interoperability or certification claims. Provide the corresponding machine-readable release/roadmap snapshot at `/compatibility.json`.

#### Alternatives considered

- Omitting roadmap information would leave visitors without a clear distinction between available products and planned ecosystem work.
- Presenting roadmap windows as firm release dates or the status snapshot as a compatibility matrix would overstate what has been validated.

#### Consequences

The status page, roadmap, and JSON snapshot must be kept consistent as releases and plans change. Planned products must not be described as released, and public roadmap updates should avoid implying guaranteed dates or tested cross-component compatibility.

#### References

- `content/ecosystem/compatibility.md`
- `content/ecosystem/roadmap.md`
- `static/compatibility.json`

### ADR-007: Use Git Flow, Conventional Commits, and Semantic Versioning

- **Date:** 2026-12-29
- **Status:** Accepted
- **Category:** Workflow

The package-version policy in this decision was superseded by [ADR-011](#adr-011-align-the-npm-package-version-with-website-releases); the Git Flow, Conventional Commits, and Semantic Versioning decisions remain in force.

#### Context

The website needs a consistent contribution and release process aligned with the Modest IoT ecosystem, with changes reviewed before production publication and releases identifiable independently of npm tooling metadata.

#### Decision

Use Git Flow: `main` is the production branch and `develop` is the integration branch. Branch feature work and fixes from `develop`; prepare releases on `release/<version>` branches and urgent production corrections on `hotfix/<version>` branches, merging those back to both long-lived branches. Use Conventional Commit messages. Version website releases using Semantic Versioning, record visitor-visible changes in `CHANGELOG.md`, and tag stable releases on `main` as `vMAJOR.MINOR.PATCH`. A `feat` normally increments MINOR, a `fix` normally increments PATCH, and a breaking change increments MAJOR. At the time of this decision, the private `package.json` version was treated as separate tooling metadata, not as the website release version; that package-version policy was superseded by [ADR-011](#adr-011-align-the-npm-package-version-with-website-releases).

#### Alternatives considered

- GitHub Flow would use only short-lived branches from `main` and provide less explicit integration and release stabilization branches.
- At the time this decision was adopted, keeping the npm package version independent preserved the separation between tooling metadata and public website releases. ADR-011 later aligned the numeric values while keeping the Git tag as the public release identifier.

#### Consequences

Pull requests should follow the branch flow described in `CONTRIBUTING.md`. Merging to `main` triggers the existing deployment workflow, so completed release and hotfix branches publish the production site. The changelog and matching Git tag identify the release. Commit-message validation and branch protections are not currently configured; the conventions are documented for contributors and reviewers to follow.

#### References

- `CONTRIBUTING.md`
- `CHANGELOG.md`
- `.github/workflows/deploy.yml`
- `package.json`

### ADR-008: Use Docusaurus internationalization for English and Spanish

- **Date:** 2026-12-29
- **Status:** Accepted
- **Category:** Internationalization

#### Context

The website serves English- and Spanish-speaking visitors. Docusaurus supports locale-aware routes and translation catalogs, but it does not automatically translate site content; locale structure and translation maintenance need a consistent approach.

#### Decision

Use Docusaurus's built-in internationalization with English as the default locale and Spanish as an additional locale. Keep English docs and blog posts in `content/` and `blog/`, provide Spanish counterparts under `i18n/es/`, and use Docusaurus translation catalogs for shared UI strings. Configure local search for both supported languages. Translate explanatory copy while preserving product-related terms.

#### Alternatives considered

- Maintaining a separate Spanish site or custom locale routing would duplicate site structure and increase maintenance.
- Relying on automatic runtime translation would not provide the editorial control needed for technical content and product terminology.

#### Consequences

Contributors must keep Spanish content and translation catalogs aligned with English changes. Search language configuration must stay aligned with supported locales, and contributors should preview the Spanish locale as well as the default locale when changing localized UI or content.

#### References

- `docusaurus.config.js`
- `README.md`
- `i18n/es/code.json`
- `i18n/es/docusaurus-plugin-content-docs/`
- `i18n/es/docusaurus-plugin-content-blog/`

### ADR-009: Use Git Flow Helper for release and hotfix operations

- **Date:** 2026-12-29
- **Status:** Accepted
- **Category:** Workflow

#### Context

The project follows Git Flow for integration and production releases, but starting and finishing release or hotfix branches involves several branch merges and tag creation. A shared maintainer workflow should make these operations consistent while retaining the existing branch and versioning conventions.

#### Decision

Use the JetBrains IDE's Git Flow Helper for starting and finishing `release/<version>` branches from `develop` and `hotfix/<version>` branches from `main`. Keep the helper's branch names aligned with the repository's Git Flow conventions through `.idea/gitflow-helper.xml`. Continue to use the Git Flow branch structure, changelog, and stable `vMAJOR.MINOR.PATCH` release-tag format defined in ADR-007. Verify the helper-created tag matches the release workflow's required format before pushing.

#### Alternatives considered

- Performing all release and hotfix branch operations manually with Git commands would avoid a plugin dependency, but would leave multi-branch merges and tag creation to individually repeated steps.
- Using a different Git Flow tool would introduce another maintainer workflow without improving compatibility with the project's existing JetBrains IDE configuration.

#### Consequences

Maintainers using the IDE can follow the same helper actions documented in `docs/release.md`. The workflow depends on Git Flow Helper being available for those IDE operations, while Git Flow itself remains usable with Git commands by contributors who do not use the plugin. Because helper-generated tag formatting must satisfy the GitHub release workflow, maintainers must inspect the tag before pushing it and avoid creating duplicate tags.

#### References

- [ADR-007: Use Git Flow, Conventional Commits, and Semantic Versioning](#adr-007-use-git-flow-conventional-commits-and-semantic-versioning)
- `docs/release.md`
- `CONTRIBUTING.md`
- `.idea/gitflow-helper.xml`
- [Git Flow Helper](https://plugins.jetbrains.com/plugin/30207-git-flow-helper)
- `.github/workflows/release.yml`

### ADR-010: Prefix release and hotfix branch versions with `v`

- **Date:** 2027-01-01
- **Status:** Accepted
- **Category:** Workflow

#### Context

The release tags use `vMAJOR.MINOR.PATCH`, but the release guide previously told maintainers to omit `v` from release branch names. That made branch naming inconsistent with the tag convention and the active `release/v1.2.0` branch.

#### Decision

Include the `v` prefix in release and hotfix branch names: `release/vMAJOR.MINOR.PATCH` and `hotfix/vMAJOR.MINOR.PATCH`. The resulting Git tag must be `vMAJOR.MINOR.PATCH` with exactly one leading `v`; verify Git Flow Helper's tag-prefix behavior because it may be configured separately from branch naming. Keep the `v` prefix out of dated changelog headings (for example, `## [1.2.0] - YYYY-MM-DD`), because the release workflow removes it from the tag before finding the matching section.

#### Alternatives considered

- Omitting `v` from release and hotfix branch versions would preserve the earlier branch examples but differ from the tag format and the established release branch.
- Adding `v` to changelog headings would require changing the release workflow's current version lookup.

#### Consequences

Git Flow Helper release and hotfix operations use branch names with a `v`-prefixed version, and maintainers verify that the generated tag has exactly one `v` before pushing. The release guide, contributor instructions, and changelog format document the distinct branch/tag and changelog conventions.

#### References

- `docs/release.md`
- `CONTRIBUTING.md`
- `.idea/gitflow-helper.xml`
- [ADR-009: Use Git Flow Helper for release and hotfix operations](#adr-009-use-git-flow-helper-for-release-and-hotfix-operations)

### ADR-011: Align the npm package version with website releases

- **Date:** 2027-01-01
- **Status:** Accepted
- **Category:** Workflow

#### Context

The website's public release is identified by its Git tag, while `package.json` and `package-lock.json` also contain a version. Keeping that metadata independent creates another version to reason about and update; for a solo maintainer, synchronizing these values makes release preparation easier to audit.

#### Decision

For every website release, keep the root package version in `package.json` and `package-lock.json` equal to the Git tag's Semantic Version without its leading `v` (for example, tag `v1.2.0` corresponds to package version `1.2.0`). During release or hotfix preparation, use `npm version <version> --no-git-tag-version` to update both manifest files without creating a Git tag. The Git tag remains the public release identifier and is created by Git Flow Helper.

#### Alternatives considered

- Keeping the private npm package version independent would preserve the previous separation but requires maintaining a second version value without a practical benefit for this private website package.
- Using the npm version command to create the release tag would overlap with Git Flow Helper's tag creation and risk duplicate or differently prefixed tags.

#### Consequences

Release and hotfix preparation includes synchronizing both npm manifest files, and reviewers can verify that the package version matches the changelog heading and the tag after removing its `v` prefix. Routine dependency changes do not independently require a version bump; the package version advances with website releases.

#### References

- [ADR-007: Use Git Flow, Conventional Commits, and Semantic Versioning](#adr-007-use-git-flow-conventional-commits-and-semantic-versioning)
- `package.json`
- `package-lock.json`
- `CHANGELOG.md`
- `docs/release.md`
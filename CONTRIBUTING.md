# Contributing

Thank you for helping improve the Modest IoT website. Contributions to the site, its published documentation, and its project guidance are welcome.

## Before you begin

- For a substantial change, open an issue first to discuss the scope and approach. For a small fix, you can open a pull request directly.
- Keep changes focused, and avoid including credentials, private information, or unrelated generated files.
- Check the relevant licensing and asset terms before contributing content or images. The repository's Apache-2.0 license does not grant permission to use Modest IoT logos, product marks, or other excluded brand assets; see [LICENSE.md](LICENSE.md).

## Develop and validate

Use Node.js 20 or newer and npm:

```bash
npm ci
npm start
```

The local site is served at `http://localhost:3000`. Before submitting a change, run the production build:

```bash
npm run build
```

There is no separate automated test script or pull-request build workflow at present. The GitHub Actions workflow builds and deploys after pushes to `main`, so run the build locally and report its result in your pull request.

## Where changes belong

- `content/` contains documentation published on the website under `/docs/`.
- `blog/` contains journal posts and author metadata.
- `src/` contains site pages, components, and build-managed styles.
- `static/` contains files copied to the published site as-is.
- Root `docs/` is for repository project notes, not Docusaurus pages. This repository is public, so those notes are publicly readable on GitHub.

For published content, prefer clear language, working links, descriptive image alternative text, and accurate distinctions between released products and roadmap plans. Do not present directional roadmap windows as commitments.

## Commit messages and versioning

Use the [Conventional Commits](https://www.conventionalcommits.org/) format:

```text
<type>[optional scope][!]: <description>
```

For example: `feat(search): add filtering to the journal`. Common types include `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, and `revert`. Use `!` or a `BREAKING CHANGE:` footer to identify an incompatible change.

Website releases follow [Semantic Versioning](https://semver.org/) and use Git tags in the form `vMAJOR.MINOR.PATCH`:

- `feat` indicates a backward-compatible website capability or content addition and normally increments MINOR.
- `fix` indicates a backward-compatible correction and normally increments PATCH.
- A breaking change (marked with `!` or `BREAKING CHANGE:`) increments MAJOR.
- Other commit types do not by themselves require a release or version increment; include them in a release when appropriate.

Record visitor-visible changes under `[Unreleased]` in [CHANGELOG.md](CHANGELOG.md), then move the relevant entries to the versioned section when releasing. Keep the private npm package version in `package.json` and `package-lock.json` aligned with the website release number, without the tag's `v` prefix. See the [release process](docs/release.md) for preparation, publication, and post-release checks. Commit messages are not currently checked automatically, so contributors and reviewers should follow this convention manually.

## Branches and pull requests

Use Git Flow with `main` as the production branch and `develop` as the integration branch. Use the IDE's Git Flow Helper for Git Flow branch operations; its branch names are configured in `.idea/gitflow-helper.xml`. The current deployment workflow publishes pushes to `main`.

- Create `feature/<name>` or `bugfix/<name>` branches from `develop` and open pull requests back to `develop`.
- Use Git Flow Helper to start and finish `release/v<version>` branches from `develop` and `hotfix/v<version>` branches from `main` (for example, `release/v1.2.0`). Finishing merges each branch into both `main` and `develop` and creates the matching `v<version>` tag; verify the tag has exactly one leading `v` before pushing. Changelog headings omit the `v` prefix (for example, `## [1.2.0] - YYYY-MM-DD`).

Include in each pull request:

- What changed and why.
- The validation you performed and any limitations.
- Screenshots or a brief visual description for user-interface changes.
- Links to related issues or discussions, if applicable.

There is no configured pull-request build check or required approval policy documented in this repository. Run `npm run build` locally and do not assume a pull request has passed automated build validation unless a check is actually present and successful.

## License

Unless an exception is identified, contributions to original source code and documentation are submitted under the Apache License 2.0 terms described in [LICENSE.md](LICENSE.md). By submitting a contribution, you confirm that you have the right to submit it under those terms. This does not change the separate status of brand assets or third-party materials.
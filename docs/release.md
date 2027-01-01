# Website release process

This guide covers preparing, publishing, and verifying a release of the Modest IoT website. The website uses Git Flow: `develop` is the integration branch and `main` is the production branch. Use the IDE's [Git Flow Helper](https://plugins.jetbrains.com/plugin/30207-git-flow-helper) to start and finish release and hotfix branches; its branch names are configured in `.idea/gitflow-helper.xml`. For contribution and versioning conventions, see [CONTRIBUTING.md](../CONTRIBUTING.md) and [CHANGELOG.md](../CHANGELOG.md).

## Release version

Use Semantic Versioning and a `vMAJOR.MINOR.PATCH` Git tag, such as `v1.2.0`. Choose the increment based on the changes since the previous release:

- A backward-compatible visitor-facing feature normally increments MINOR.
- A backward-compatible correction normally increments PATCH.
- An incompatible change normally increments MAJOR.

Keep the private npm package version in `package.json` and `package-lock.json` aligned with the website release number, without the tag's `v` prefix. For example, tag `v1.2.0` corresponds to package version `1.2.0`. This avoids maintaining separate version numbers in a solo-maintainer workflow. The Git tag remains the public release identifier. The current release workflow accepts stable `vMAJOR.MINOR.PATCH` tags only, so prerelease tags such as `v1.2.0-rc.1` are not supported.

## Prepare the release

1. **Review the release scope.** Confirm the intended changes are merged into `develop`, choose the version, and check that visitor-visible changes are recorded under `[Unreleased]` in `CHANGELOG.md`. Include relevant content, UI, and localization changes; omit routine internal changes unless they are useful to maintainers.
2. **Create a release branch.** Use Git Flow Helper's **Start Release** action from the current `develop` branch, including the `v` prefix in the version (for example, `v1.2.0` creates `release/v1.2.0`).
3. **Finalize the changelog.** Move the changes included in this release from `[Unreleased]` into a dated heading such as `## [1.2.0] - YYYY-MM-DD`, without the `v` prefix. The release workflow strips the prefix from the tag before looking up this section; it needs a non-empty matching version section to create release notes. Keep an `[Unreleased]` section for subsequent work.
4. **Synchronize the package version.** From the repository root, update both npm manifest files to the release version without the `v` prefix. For example, for `v1.2.0`, run:

   ```bash
   npm version 1.2.0 --no-git-tag-version
   ```

   This updates `package.json` and `package-lock.json` without creating a Git tag, which remains the Git Flow Helper's release step. Confirm the root package version in both files is `1.2.0` before proceeding.

5. **Validate the candidate.** Run the production build and review the generated site, including both English and Spanish when the release changes localized content or shared UI:

   ```bash
   npm ci
   npm run build
   ```

   Resolve build failures and verify relevant documentation, journal, navigation, search, links, and public status data before merging.
6. **Finish the release.** After validation and review, use Git Flow Helper's **Finish Release** action. It merges the release into `main` and `develop` and creates a release tag. The merge to `main` triggers the GitHub Pages deployment once pushed.
7. **Verify and push the release.** Confirm the helper created the expected `vMAJOR.MINOR.PATCH` tag on the release commit, with exactly one leading `v` (for example, `v1.2.0`, not `vv1.2.0`), then push the updated `main` and `develop` branches and that tag to `origin` using the IDE or Git. The release workflow requires the `v` prefix and a matching changelog section; do not create a duplicate tag if the helper already created it.

   If the generated tag does not match the required format, correct it before pushing. In particular, verify the helper's tag-prefix behavior when the branch version already begins with `v`. The workflow checks the tag format and changelog entry but does not check branch ancestry.

## Automated publication

- A push to `main` starts `.github/workflows/deploy.yml`, which builds the site and deploys the `build/` output to GitHub Pages.
- A pushed `v*` tag starts `.github/workflows/release.yml`. It validates the stable tag format, builds the site, extracts the matching version section from `CHANGELOG.md`, and creates a GitHub Release with a ZIP of the built website.
- These workflows run independently. A successful deployment does not by itself confirm that the GitHub Release was created, and a successful release job does not confirm the live site is serving the expected content.

## Post-release checks

1. Check both the deployment and release workflow runs in GitHub Actions. If either fails, inspect its logs, fix the cause, and rerun or correct the workflow as appropriate.
2. Open the GitHub Release for the tag. Verify the title/tag, generated notes, and `modest-iot-website-v<version>.zip` asset.
3. Visit [modest-iot.com](https://modest-iot.com) and verify the released changes are live. Check the Spanish locale as well when translations or shared localized UI changed.
4. Confirm any release-related product status, roadmap, and `static/compatibility.json` updates agree, when applicable.
5. Once both branches contain the release and publication is verified, confirm the local `release/v<version>` branch was removed when finishing; remove any remaining remote release branch if appropriate. Keep the tag and release record as the version’s history, and continue new work from `develop`.

## Hotfixes

For an urgent production correction, use Git Flow Helper's **Start Hotfix** action from `main` with the `v`-prefixed version (for example, `v1.2.1` creates `hotfix/v1.2.1`). Make the focused fix, update the changelog with a dated section such as `## [1.2.1] - YYYY-MM-DD`, and synchronize the package manifests by running `npm version 1.2.1 --no-git-tag-version`. Build and review the candidate, then use **Finish Hotfix** to merge it into both `main` and `develop` and create its tag. Verify the tag uses `vMAJOR.MINOR.PATCH`, then push both branches and the tag to `origin` and follow the same automated publication and post-release checks above. Non-urgent corrections should follow the regular `bugfix/<name>` flow from `develop`.
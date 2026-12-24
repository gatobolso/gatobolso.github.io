# gatobolso.github.io

Official GitHub Pages site for open-source Android and self-hosted applications by **gatobolso**.

## Adding a New App

1. Put the app's icon and screenshots inside `assets/<app-id>/`.
2. Add a new object to the `APPS` array in [`apps.js`](apps.js).
3. Commit and push to `main`. GitHub Pages deploys automatically (`.nojekyll` disables Jekyll processing).

## Versions and Changelogs

The [Update releases](.github/workflows/update-releases.yml) workflow runs every 6 hours, and whenever `apps.js` changes. It reads the latest release and the `CHANGELOG.md` of each app repository and saves them to `releases.js`. Do not edit that file by hand.

For each new app release:

- Attach the APK as `app-release.apk`.
- Add a `## [x.y] - YYYY-MM-DD` section to the app's `CHANGELOG.md`, with the same version as the release tag.

If either is missing, the workflow run fails and GitHub notifies the owner by email. To update the site right away, run the workflow from the Actions tab.

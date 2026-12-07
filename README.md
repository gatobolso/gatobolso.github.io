# gatobolso.github.io

Official GitHub Pages site for open-source Android and self-hosted applications by **gatobolso**.

## Adding a New App

1. Put the app's icon and screenshots inside `assets/<app-id>/`.
2. Add a new object to the `APPS` array in [`apps.js`](apps.js) (set `featured: true` on the app you want highlighted at the top).
3. Commit and push to `main`. GitHub Pages deploys automatically (`.nojekyll` disables Jekyll processing).

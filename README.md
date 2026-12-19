# lift-gym-app

LIFT gym log — a small installable workout log (PWA) served from GitHub Pages.

- `index.html` — the whole app (markup, styles, script). Data stays on the phone (localStorage).
- `sw.js` — offline cache and the "new version available" prompt.
- `manifest.webmanifest`, `icon-*.png` — install metadata and the app icon.
- `inter.woff2`, `orbitron.woff2` — Inter and Orbitron fonts (SIL Open Font License), bundled so the app works offline.

Release: bump `VERSION` in both `index.html` and `sw.js` to the same value, commit as `vX.Y.Z: summary`, push to `main`.

# lift-gym-app

LIFT gym log — a small installable workout log (PWA) served from GitHub Pages.

- `index.html` — the whole app (markup, styles, script). Data stays on the phone (localStorage).
- `sw.js` — offline cache and the "new version available" prompt.
- `manifest.webmanifest`, `icon-*.png` — install metadata and the app icon.
- `exercises.json` — the exercise list the app suggests from. See below.
- `inter.woff2`, `orbitron.woff2` — Inter and Orbitron fonts (SIL Open Font License), bundled so the app works offline.

Release: bump `VERSION` in both `index.html` and `sw.js` to the same value, commit as `vX.Y.Z: summary`, push to `main`.

## Changing the exercise list (no app update needed)

Edit `exercises.json` and push to `main`. Do **not** bump `VERSION` — phones download the new list on their own within about half a day, with no update prompt.

Each entry is `{"name": "Leg Press", "part": "Legs", "type": "weight"}`.

- `part` — the body part chip it appears under. New parts can be added to the `parts` list at the top.
- `type` — how it is logged: `weight` (kg × reps), `reps` (reps only), `seconds` (holds), `minutes` (cardio).

The app ignores a file it cannot read and keeps the last good list, and it skips entries with a `type` it does not know. Removing or renaming an entry never changes saved workouts or history.

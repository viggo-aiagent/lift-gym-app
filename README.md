# lift-gym-app

LIFT gym log — a small installable workout log (PWA) served from GitHub Pages.

- `index.html` — the whole app (markup, styles, script). Data stays on the phone (localStorage).
- `sw.js` — offline cache and the "new version available" prompt.
- `manifest.webmanifest`, `icon-*.png` — install metadata and the app icon.
- `exercises.json` — the exercise list the app suggests from, with the muscles each exercise works. See below.
- `art/` — exercise drawings (SVG): start, end and a small list picture per exercise.
- `inter.woff2`, `orbitron.woff2` — Inter and Orbitron fonts (SIL Open Font License), bundled so the app works offline.

Release: bump `VERSION` in both `index.html` and `sw.js` to the same value, commit as `vX.Y.Z: summary`, push to `main`.

## Changing the exercise list (no app update needed)

Edit `exercises.json` and push to `main`. Do **not** bump `VERSION` — phones download the new list on their own within about half a day, with no update prompt.

Each entry is `{"name": "Leg Press", "part": "Legs", "type": "weight"}`.

- `part` — the body part chip it appears under. New parts can be added to the `parts` list at the top.
- `type` — how it is logged: `weight` (kg × reps), `reps` (reps only), `seconds` (holds), `minutes` (cardio).

- `mus` — muscles worked, as `main/supporting`, one letter each: `c` chest, `s` shoulders, `b` biceps, `t` triceps, `f` forearms, `a` abs, `o` obliques, `q` quads, `h` hamstrings, `g` glutes, `k` calves, `l` back (lats), `p` traps, `w` lower back. Example: `"c/st"`. Drives the muscle map.
- `pic` — optional: the name of its drawings in `art/`. `"pic": "chest-press"` uses `art/chest-press-1.svg` (start), `art/chest-press-2.svg` (end) and `art/chest-press-t.svg` (small list picture). Add `"hold": true` when there is only one drawing (`-1`), as for a plank. Several exercises may share one `pic`. Without `pic` the app shows the body with the worked muscles instead.

### Adding or changing drawings (no app update needed)

Add the SVG files to `art/`, set `pic` on the exercise, and raise the `art` number at the top of `exercises.json` by one. Phones download the drawings in the background and keep them for offline use. Raise `art` whenever an existing drawing file changes, otherwise phones keep the old one.

The app ignores a file it cannot read and keeps the last good list, and it skips entries with a `type` it does not know. Removing or renaming an entry never changes saved workouts or history.

## Changing the workout and program templates (no app update needed)

Edit `templates.json` and push to `main`. Do **not** bump `VERSION` — it reaches phones the same way as the exercise list.

Each workout is `{"name": "Push", "level": "Intermediate", "exercises": [{"name": "Barbell Bench Press", "sets": 4, "reps": 8}]}`.

- `level` — the chip it appears under. The chip order comes from the `levels` list at the top.
- `reps` — reps, or seconds / minutes when the exercise is logged that way. The app looks the exercise up in the exercise list to know which; add `"type"` only for an exercise that is not in that list.
- Names must be unique and at most 24 characters. `where` is informational and not shown yet.

**Programs** are in the same file, under `programs`. Each is `{"name": "Push Pull Legs", "level": "Intermediate", "workouts": ["Push", "Pull", "Legs"]}` — a named group of workouts from the `workouts` list, in order. A workout name that is not in the file is skipped, and a program with no valid workouts is left out.

A file the app cannot read is ignored and the last good list stays. Workouts already added to a phone are copies, so editing or removing a template never changes them.

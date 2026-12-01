# Changelog

All updates are opt-in. Nothing updates on its own. A dev reads this file
first, then chooses whether to update, and stays on the old version for
as long as they want.

## 0.1.2 — 2026-12-01

What changed in this release:

- Filled in `llms.txt` with the real site entry points and paths.
- Filled in `MASTER_SPEC.md` as the site spec.
- Added `scripts/verify.mjs` and `tests/smoke.test.mjs`. The check is `node tests/smoke.test.mjs`.
- Added the site skill `skills/site-publish/SKILL.md` — publishing an article and updating the sales page without breaking a live URL or publishing a draft.
- CI (`.github/workflows/ci.yml`) is staged, not live — it has to be added by hand in the GitHub app.

What breaks in 0.1.2:

- Nothing breaking.

What a dev should check before updating:

- Read this entry first, then update only if they want the new bits.

## 0.1.1 — 2026-11-28

What changed in this release:

- agent-etiquette synced from its canonical (keeps this repo's own signature color).
- repo-audit synced from its canonical.
- skill-use synced from its canonical.
- likeness-gate synced from its canonical.

What breaks in 0.1.1:

- Nothing breaking.

What a dev should check before updating:

- Read this entry first, then update only if they want the new bits.

## 0.1.0 — [date]

What changed in this release:

- First release. [Write one short line per change.]

What breaks in 0.1.0:

- Nothing breaking. [Or: list exactly what breaks, and what to check.]

What a dev should check before updating:

- Read this entry first, then update only if they want the new bits.
- Install the pinned version: `npm install [package-name]@0.1.0`.
- Run `node tests/smoke.test.mjs` after updating.
- If they do not want any of this, they can stay on their old version.
  Nothing will change in their project until they run the update.

## How to version

- A fix is a patch version: 0.1.0 becomes 0.1.1.
- A new feature is a minor version: 0.1.0 becomes 0.2.0.
- A breaking change is a major version: 0.1.0 becomes 1.0.0.

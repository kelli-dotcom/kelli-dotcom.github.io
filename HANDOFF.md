# Active Handoff (`HANDOFF.md`)

> **Owner:** CRTA Tech Solutions
> **Repository:** `[repo-url]`
> **Status:** `v0.1.2` — Filled llms.txt and MASTER_SPEC, added the site check and the site-publish skill.

## Completed

- [x] `2026-11-28` — Synced 4 shared skills from their canonicals: agent-etiquette, repo-audit, skill-use, likeness-gate.
- [x] `2026-12-01` — Filled `llms.txt` and `MASTER_SPEC.md` from the repo's own docs. Added `scripts/verify.mjs` and `tests/smoke.test.mjs` (run `node tests/smoke.test.mjs`). Added the site skill `skills/site-publish/SKILL.md`. Docs, templates, and skills only — no live page, article, or sales-page content was changed.

## Verification command

```bash
node tests/smoke.test.mjs
```

## Exact next step

1. Add `.github/workflows/ci.yml` by hand in the GitHub app — it is staged at `agent-ready-work/step12b/kelli-dotcom.github.io/.github/workflows/ci.yml`, not live, because the push credential cannot write under `.github/workflows/`. Once it is live, add it to the required-files list in `scripts/verify.mjs`.

Skills used (step 12, 2026-12-01): skill-writer, find-the-genius, signature-move, how-they-think, the-spark, genius-in-the-work, user-empathy-research, category-positioning-audit, price-worth, clear-communication, likeness-gate.

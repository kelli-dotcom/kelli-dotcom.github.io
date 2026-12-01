# Site Spec — kelli-dotcom.github.io

This is the spec for the live site repo. It says what this repo must be
and what the site must do. The seed template it started from lives in
repoverse-master; this file is the site version of it, filled in from
the repo's own docs.

## What this repo is

- One repo, one project, one job: the live site at
  https://kelli-dotcom.github.io. A repo that does two jobs gets split.
- A public site repo. The site is public; the product code it links to
  (Built Already) stays private unless the owner says public.
- This repo IS the live site. Every file on `main` is served. A push
  here is a publish. Nothing here is a draft copy.

## What the site is

- The home page (`index.html`, `index.css`, `index.js`) for Kelli
  Reeves-Jennings — founder of CRTA Tech Solutions and CRTA Kidz.
- The Tech Worth Knowing blog under `worth-knowing/` — articles with
  their own `.css` beside them (and a `.js` when one needs it).
- The Built Already sales page (`pro-vault.html`, with `pro-vault.css`).
- The site mark (`feather-mark.svg`) and the Google verification file
  (`googled6b7f35386fbd10e.html`).

## What it does, and what it does NOT do

- It publishes articles and the sales page, and nothing else. It is a
  static site. No server, no database, no build step.
- It never renames `pro-vault.html`. The live URL is
  `kelli-dotcom.github.io/pro-vault.html`, and renaming it breaks the
  link every buyer already has.
- It never publishes a draft. A file with `-draft` in the name stays a
  draft until the owner says, in exact words, to drop `-draft` from
  the name.
- It never changes a live article's file name. The file name is the
  live URL. A rename is a broken link.
- Agent work here touches docs, templates, and skills only — unless the
  owner approves a live page change in exact words first. See
  `skills/site-publish/SKILL.md`.

## The standard files

Every repo carries the standard files from the master: the README, the
agent contract, the ignore list, the env example, the changelog, the
handoff, the mistakes log, the llms map, the contributing guide, the
manifest, the why, the feather standard, the security note, the code of
conduct, the verify script, the new-repo script, the start-here spec,
the example, the agent-etiquette skill, the repo-audit skill, the
skill-use skill, the likeness-gate skill, the site-publish skill, the
nation model, the routes map, the smoke test, the pull request
template, and the issue template. The check is
`node tests/smoke.test.mjs`. It must pass.

This repo has no `package.json` and no `LICENSE` file. The verify
script does not require them. The CI workflow
(`.github/workflows/ci.yml`) is staged, not live — the push credential
cannot write under `.github/workflows/`, so the owner adds it by hand
in the GitHub app. Until then it is not in the required-files list.

## Entry points

- State: `HANDOFF.md`, `mistakes.md`, `llms.txt`, `CHANGELOG.md`
- Spec: `docs/START_HERE.md`
- Check: `node tests/smoke.test.mjs`
- Skill: `skills/agent-etiquette/SKILL.md`

## The master rules

- Propose first, build only after explicit approval. An information
  request is never build approval. Show the exact wording first, wait
  for the yes, then build.
- One bit at a time. Build one piece, test it, report it, then move on.
- Define first. No layout, no app, no feature is built without a brief
  first: the feature list, the style guide, one job per screen, and the
  states per screen. The brief is approved in exact words before any
  builder is sent.
- Never silently change a brand colour. A fix that would change a colour,
  a token, or a brand value is reported first, and a human decides.
- No private data in public repos. No keys, no passwords, no databases,
  no uploads, no .env files. Ever.
- Product code stays private unless the owner says public.
- Verify before reporting. Never claim a task is complete from the build
  alone. Check it with a direct tool result, a file read, an exit code,
  or a test pass. If it cannot be verified, say so plainly.
- Rule of 2. A failing command, build, or edit gets at most 2 retries
  with the same error. Then halt, report the exact error, and wait.
- Every repo carries ROUTES.md, the map of how the repos work together.
- Every repo records skill use in HANDOFF.md under "Skills used", one
  line per skill per use.
- NATION.md is the motherboard. Every new repo gets a layer and a
  position in it before it is built.

## The budgets (Feather Standard)

- A code file stays under 20 KB.
- A theme file stays under 8 KB.
- A kit engine stays under 6 KB.
- A single theme's CSS stays under 400 bytes.
- Contrast: text at 4.5:1 for AA and 7:1 for AAA, muted text at 4.5:1
  for AA. Measure text against the surface it sits on, and take the
  worst case.

## Skills

- A skill is one job, written plain, under 8 KB, with zero dependencies.
- Shared skills live in this master, in `skills/`. The shared skills are
  agent-etiquette, repo-audit, skill-use, and likeness-gate.
- Per-project skills live in the project repo, in `skills/`, named for
  the job they do. This repo's own skill is site-publish: changing the
  live site without breaking a live URL or publishing a draft.
- A skill never names the owner. It says "the owner approves", never a
  person's name. A buyer becomes the owner of their own copy.

## Before a launch or a sale

- The repo is audited with the repo-audit skill. The audit measures every
  claim a second time from the raw files. No claim ships without a
  measurement behind it.
- The copy is checked with the owner's likeness gate before it ships.
- The offer is checked with the positioning and empathy skills before
  it is sold.
- Nothing brand-affecting ships unseen. The owner approves the exact
  wording first.

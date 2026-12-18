# site-publish

Use when changing the live site.

## The job

Publish a change to the live site — a new article, or an update to the
sales page — without breaking a live URL or publishing a draft. This
repo IS the live site. Every file on `main` is served. A push here is
a publish, not a draft.

## How it works

1. Read `docs/START_HERE.md` and `HANDOFF.md` first. Check
   `mistakes.md` before editing, so an old mistake is not repeated.
2. For a new article: write it under `worth-knowing/`, named for the
   article, with its own `.css` beside it — and a `.js` beside it only
   when the article needs one. That is the pattern the live articles
   follow.
3. A file with `-draft` in the name is a draft, not published. To
   publish it, drop `-draft` from the name only when the owner says so
   in exact words. Never publish a draft on a guess.
4. For the sales page: edit `pro-vault.html` in place. Never rename
   it. The live URL is `kelli-dotcom.github.io/pro-vault.html`, and
   renaming it breaks the link every buyer already has.
5. Never rename a live article either. The file name is the live URL.
   A rename is a broken link.
6. Run the check before reporting: `node tests/smoke.test.mjs`. It must
   pass. If it fails, fix it — do not push past it.
7. Push, then verify live: the changed file on the live site matches
   the pushed file, byte for byte. If it does not match, say so plainly.
8. Update `HANDOFF.md` and `CHANGELOG.md`, and record the skills used.

## What it is not

- It is not a redesign. A new layout needs a define-first brief,
  approved in exact words, before anything is built.
- It is not a new page. A new page is proposed first, in exact words,
  and built only after the yes.
- It is not a shortcut past the owner. A live page change ships only
  after the owner approves the exact wording.

## What it never does

- It never renames `pro-vault.html`.
- It never renames a live article.
- It never publishes a file with `-draft` in the name.
- It never changes a live page without running the smoke test first.
- It never claims the site is updated from the push alone. The live
  page is checked, or it is not called done.

## Real cases

- Verizon free AI training article —
  `worth-knowing/verizon-free-ai-training.html`, with its own `.css`
  and `.js` beside it. Live, and linked from the profile README as the
  Tech Worth Knowing example. (This repo's tree; `Kelli-dotcom`
  README.md.)
- WGU transfer credits article —
  `worth-knowing/wgu-transfer-credits.html`, with its own `.css` and
  `.js` beside it. (This repo's tree.)
- DataCamp free data skills article —
  `worth-knowing/datacamp-free-data-skills.html`, with its own `.css`
  beside it. (This repo's tree.)
- Drafts that are still drafts —
  `worth-knowing/elevenlabs-free-ai-voices-draft.html` and
  `worth-knowing/muse-voice-picker-draft.html` still carry `-draft` in
  the name. They are not published. (This repo's tree.)
- The sales page keeps its name — `pro-vault.html` is the Built Already
  sales page. The name stays because renaming it breaks the live URL.
  (This repo's README.md.)

## The rule

A live URL never breaks, and a draft never ships as published.

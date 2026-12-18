# Skill Use

Use when checking whether the right skills were used.

Make sure the skills were used. A repo is not done because a file was
written. It is done because the right skills were used on it, and the use
is recorded where anyone can check it.

## The four questions

Before doing a job, the agent asks four questions. They decide which skill fires, and when.

- When to get a skill — the work needs something this repo does not have, or a buyer asks for something. That gap is the signal. No gap, no skill.
- What skill to pick — match the work to the trigger line in the registry, not just the job. The trigger says when the skill fires. The job says what it does. Match the trigger first.
- How to use it — read the skill file and follow it, one job at a time. The skill names its own job. If the agent does the job without reading the skill, the job is not done.
- When to use it — when the trigger fires, and only then. A skill that fires on the wrong work is noise. A skill that never fires is dead weight. Fire on the trigger, stay silent otherwise.

## What it checks

For each repo, check whether the skills that apply to it were used:

- github-push — was the file pushed the right way (repo name only,
  verified by reading back)?
- github-verify — was the repo's state verified before reporting (file
  count, commits, blob SHAs)?
- github-new-repo — was a new repo made from the seed?
- github-contribute — was a contribution done the right way (fork, sync,
  branch, one fix, delete the fork)?
- github-pages — was the site verified live by direct read, not by
  browser cache?
- github-security — was the push checked for secrets, and is the
  visibility right?
- keep-light — is every file under its budget, and is the README under
  1 KB?
- agent-efficiency — was the work done with the least gas that still
  produces an exceptional product?
- Likeness gate — was the copy checked against the owner's voice
  standard before it shipped?
- repo-audit — were the repo's claims recomputed from the raw files
  before launch or sale?

## How it works

- Each repo carries a small record of skill use. The record is one short
  line in HANDOFF.md naming the skills used, written on the files line
  of the five-line handoff. One line, kept short, never a section.
- The agent reads the skill before doing a job. The skill names the job.
  If the agent does the job without reading the skill, the job is not
  done.
- After the job, the agent writes the record. The record is the proof. A
  job with no record is a job that cannot be proven.
- To check a repo, read its HANDOFF.md and its tree. For each skill that
  applies, check whether the record is there and whether the work matches
  the record. A record that says a skill was used, but the work does not
  show it, is a finding.

## The record

One short line in HANDOFF.md, on the files line of the five-line handoff:

- `Skills used: github-push, keep-light.`

One line naming the skills used, kept short. It counts as one of the five
lines, so the handoff stays five lines and under 1 KB.

## What counts as used

- The skill was read before the job.
- The job followed the skill's rules.
- The record was written after the job.
- All three, or it does not count.

## What it is not

- It is not the job. It checks whether the right skills were used. It does not do the work itself.
- It is not a list of every skill. It checks the skills that apply to the repo, and only those.
- It is not a score. There is no grade for a repo, only the record of what was read, followed, and written down.

## What this skill does not do

- It does not do the job itself. Each skill does its own job.
- It does not force a skill onto a repo where it does not apply. A repo
  that has no site does not need github-pages.
- It does not punish. It reports what is missing, and the agent
  facilitates the fix.

## Real cases

- The Nov 30 feather-speed build recorded its skills used in HANDOFF.md: prove-it, skill-writer, likeness-gate, the genius suite, and the empathy skills, all read live first. Source: feather-speed HANDOFF.md, "Skills used".
- The Dec 1 agent-ready inventory read the genius suite, the empathy skills, and the likeness gate live from the repos before checking a single repo, and recorded the standard it used. Source: agent-ready-inventory-2026-12-01.md.
- The repoverse-master registry work recorded its skills used: skill-recommender and repo-promoter wired the registry, and skill-use and skill-recommender added the triggers. Source: repoverse-master HANDOFF.md, "Skills used".

## The rule

Read it before the job, follow it during the job, record it after the job — one short line naming the skills used, on the files line of the five-line handoff. All three, or it does not count.

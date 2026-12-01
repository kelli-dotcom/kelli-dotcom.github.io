#!/usr/bin/env node
/**
 * Site check. Zero dependencies.
 * Confirms every required file in this repo is present, the two live
 * pages are non-empty, and every code file is feather true: no code
 * file over 20 KB. HTML is content, not code, so it is not counted
 * against the code budget — but a live page must exist and be
 * non-empty, or the site is broken.
 * This repo is a live site with images, not the master template, so
 * there is no whole-repo total budget here. Only the per-file budget
 * applies.
 * See FEATHER_STANDARD.md for the rule and the budgets.
 * Usage: node scripts/verify.mjs
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const REQUIRED_FILES = [
  "README.md",
  "AGENTS.md",
  "llms.txt",
  "HANDOFF.md",
  "CHANGELOG.md",
  "mistakes.md",
  "MASTER_SPEC.md",
  "MASTER_MANIFEST.md",
  "NATION.md",
  "ROUTES.md",
  "WHY_REPOVERSE.md",
  "FEATHER_STANDARD.md",
  "SECURITY.md",
  "CODE_OF_CONDUCT.md",
  "CONTRIBUTING.md",
  ".gitignore",
  ".env.example",
  "docs/START_HERE.md",
  "examples/example.md",
  "scripts/new-repo.mjs",
  "scripts/verify.mjs",
  "tests/smoke.test.mjs",
  "skills/agent-etiquette/SKILL.md",
  "skills/repo-audit/SKILL.md",
  "skills/skill-use/SKILL.md",
  "skills/likeness-gate/SKILL.md",
  "skills/site-publish/SKILL.md",
  ".github/pull_request_template.md",
  ".github/ISSUE_TEMPLATE/bug-report.md",
  "index.html",
  "index.css",
  "index.js",
  "pro-vault.html",
  "pro-vault.css",
  "feather-mark.svg",
];

// NOTE: this repo has no package.json and no LICENSE file, so neither
// is required here. The CI workflow (.github/workflows/ci.yml) is
// staged, not live — the push credential cannot write under
// .github/workflows/ — so it is not required here either. Add it to
// this list once the owner adds it by hand in the GitHub app.

export const FEATHER_CODE_BYTES = 20480;

// Code files are checked by size. Docs, pictures, and pages are not
// code, so they are skipped here. A README is supposed to be long,
// a picture is not code, and an article page is content.
const CHECKED_EXTS = new Set([
  ".mjs", ".js", ".ts", ".tsx", ".jsx", ".css", ".json",
  ".yml", ".yaml", ".sh",
]);

// Generated or private folders are not code, so the feather
// check skips them. Everything else is checked by size.
const SKIP_DIRS = new Set([
  ".git",
  "node_modules",
  "dist",
  ".next",
  "out",
  "build",
  "blobs",
  "uploads",
  "sessions",
]);

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export function checkFiles(rootDir = root) {
  const missing = REQUIRED_FILES.filter((f) => !existsSync(resolve(rootDir, f)));
  const emptyPages = ["index.html", "pro-vault.html"].filter((f) => {
    const full = resolve(rootDir, f);
    return existsSync(full) && statSync(full).size === 0;
  });
  return { missing, emptyPages };
}

function walk(dir, out) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(full, out);
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

export function checkFeather(rootDir = root) {
  const files = walk(rootDir, []);
  const overBudget = [];
  for (const full of files) {
    const size = statSync(full).size;
    const ext = full.slice(full.lastIndexOf(".")).toLowerCase();
    if (!CHECKED_EXTS.has(ext)) continue;
    if (size > FEATHER_CODE_BYTES) {
      overBudget.push({ file: full.replace(rootDir + "/", ""), size });
    }
  }
  return { overBudget, fileCount: files.length };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isMain) {
  const { missing, emptyPages } = checkFiles();
  if (missing.length > 0) {
    console.error(`Missing ${missing.length} file(s):`);
    for (const f of missing) console.error(`  - ${f}`);
    process.exit(1);
  }
  if (emptyPages.length > 0) {
    console.error(`Empty live page(s): ${emptyPages.join(", ")}`);
    process.exit(1);
  }
  console.log(`Site complete: ${REQUIRED_FILES.length} required files present, live pages non-empty.`);
  const feather = checkFeather();
  console.log(`Feather check: ${feather.fileCount} files.`);
  if (feather.overBudget.length > 0) {
    console.error(`Feather fail: ${feather.overBudget.length} file(s) over ${FEATHER_CODE_BYTES} bytes:`);
    for (const f of feather.overBudget) console.error(`  - ${f.file} (${f.size} bytes)`);
    process.exit(1);
  }
  console.log("Feather check passed: no code file over 20 KB.");
}

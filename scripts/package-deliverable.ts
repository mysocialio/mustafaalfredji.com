#!/usr/bin/env npx tsx
/**
 * Packages a product's `deliverable/` folder into a sellable zip.
 *
 * What it does, in order:
 *   1. Reads the release version from `deliverable/VERSION.md` and stamps it
 *      into every markdown file's `system_version` frontmatter.
 *   2. Runs the leakage linter: any term from `_authoring/denylist.txt`
 *      found in a shipped file FAILS the build. This is what keeps client
 *      material, personal content, and tooling couplings out of the paid zip.
 *   3. Regenerates `for-chatgpt/` — the system pre-merged into seven bundle
 *      files, because ChatGPT Projects cap file counts.
 *   4. Stages shipped files (excluding `_authoring/`) under a top-level
 *      folder and zips them with `zip -r -X` (macOS/Linux assumption).
 *   5. Prints the R2 upload command.
 *
 * The deliverable source is gitignored — this repo is public and the zip is
 * a paid product. Local folder + the uploaded R2 object are the source of
 * truth.
 *
 * Usage:
 *   npm run package:products              # defaults to brand-doctrine
 *   npx tsx scripts/package-deliverable.ts <product-slug>
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const SLUG = process.argv[2] ?? 'brand-doctrine';

/** Per-product packaging config; add an entry per sellable product. */
const PRODUCTS: Record<string, { zipName: string; rootFolder: string; r2Key: string }> = {
  'brand-doctrine': {
    zipName: 'the-brand-doctrine-system.zip',
    rootFolder: 'brand-doctrine-system',
    r2Key: 'brand-doctrine/the-brand-doctrine-system.zip',
  },
};

/** ChatGPT Projects cap file counts, so the system ships pre-merged there. */
const CHATGPT_BUNDLES: Record<string, string[]> = {
  'architect-bundle.md': [
    '2-architect/01-doctrine-architect.md',
    '2-architect/02-phase-1-foundation.md',
    '2-architect/03-phase-2-psychology.md',
    '2-architect/04-phase-3-voice.md',
    '2-architect/05-phase-4-attention.md',
    '2-architect/06-phase-5-growth.md',
    '2-architect/07-dependency-map.md',
    '2-architect/08-master-context-compiler.md',
  ],
  'templates-layer-1-foundation.md': [
    '3-templates/_chassis.md',
    '3-templates/01-brand-positioning.template.md',
    '3-templates/02-ideal-audience-profile.template.md',
    '3-templates/03-ideal-enemy-profile.template.md',
    '3-templates/04-aspirational-identities-and-shadows.template.md',
  ],
  'templates-layer-2-psychology.md': [
    '3-templates/05-hidden-desire.template.md',
    '3-templates/06-psychological-depth.template.md',
    '3-templates/07-emotional-anchoring.template.md',
  ],
  'templates-layer-3-voice.md': [
    '3-templates/08-voice-and-tone.template.md',
    '3-templates/09-simple-script-style.template.md',
    '3-templates/10-power-words.template.md',
  ],
  'templates-layer-4-attention.md': [
    '3-templates/11-hooks-strategy.template.md',
    '3-templates/12-sharing-psychology.template.md',
  ],
  'templates-layer-5-growth.md': [
    '3-templates/13-content-pillars-and-formats.template.md',
    '3-templates/14-monetization-path.template.md',
  ],
  'daily-use-bundle.md': [
    '4-daily-use/create-content-workflow.md',
    '4-daily-use/content-template.md',
    '4-daily-use/prompt-library.md',
  ],
};

const product = PRODUCTS[SLUG];
if (!product) {
  console.error(`No packaging config for "${SLUG}". Known: ${Object.keys(PRODUCTS).join(', ')}`);
  process.exit(1);
}

const repoRoot = path.resolve(import.meta.dirname, '..');
const deliverableDir = path.join(repoRoot, 'src/features/products', SLUG, 'deliverable');
const outDir = path.join(repoRoot, 'dist-deliverables');

if (!fs.existsSync(deliverableDir)) {
  console.error(`Missing deliverable folder: ${deliverableDir}`);
  process.exit(1);
}

/* ---- 1. Version stamp ---------------------------------------------------- */

const versionFile = path.join(deliverableDir, 'VERSION.md');
const versionMatch = fs.existsSync(versionFile)
  ? fs.readFileSync(versionFile, 'utf8').match(/\*\*(\d+\.\d+\.\d+)\*\*/)
  : null;
const version = versionMatch?.[1];
if (!version) {
  console.error('Could not read a **X.Y.Z** version from VERSION.md');
  process.exit(1);
}

/** Every shipped file path (relative), excluding authoring material. */
function shippedFiles(): string[] {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === '_authoring' || entry.name === '.DS_Store') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else files.push(path.relative(deliverableDir, full));
    }
  };
  walk(deliverableDir);
  return files.sort();
}

let stamped = 0;
for (const rel of shippedFiles()) {
  if (!rel.endsWith('.md')) continue;
  const full = path.join(deliverableDir, rel);
  const content = fs.readFileSync(full, 'utf8');
  const next = content.replace(/^(system_version:\s*).+$/m, `$1${version}`);
  if (next !== content) {
    fs.writeFileSync(full, next);
    stamped += 1;
  }
}
console.log(`Version ${version} stamped into ${stamped} file(s).`);

/* ---- 2. Leakage linter --------------------------------------------------- */

const denylistFile = path.join(deliverableDir, '_authoring/denylist.txt');
const denyTerms = fs.existsSync(denylistFile)
  ? fs
      .readFileSync(denylistFile, 'utf8')
      .split('\n')
      .map(line => line.trim())
      .filter(line => line && !line.startsWith('#'))
  : [];

if (denyTerms.length === 0) {
  console.error('Denylist missing or empty — refusing to package unlinted files.');
  process.exit(1);
}

const leaks: string[] = [];
for (const rel of shippedFiles()) {
  const content = fs.readFileSync(path.join(deliverableDir, rel), 'utf8').toLowerCase();
  for (const term of denyTerms) {
    if (content.includes(term.toLowerCase())) leaks.push(`${rel}: "${term}"`);
  }
}
if (leaks.length > 0) {
  console.error(`LEAKAGE — ${leaks.length} denylist hit(s). Nothing was packaged:`);
  for (const leak of leaks) console.error(`  ${leak}`);
  process.exit(1);
}
console.log(`Leakage linter clean (${denyTerms.length} terms checked).`);

/* ---- 3. ChatGPT bundles -------------------------------------------------- */

const chatgptDir = path.join(deliverableDir, 'for-chatgpt');
fs.rmSync(chatgptDir, { recursive: true, force: true });
fs.mkdirSync(chatgptDir, { recursive: true });

for (const [bundleName, parts] of Object.entries(CHATGPT_BUNDLES)) {
  const missing = parts.filter(part => !fs.existsSync(path.join(deliverableDir, part)));
  if (missing.length > 0) {
    console.error(`Bundle ${bundleName} is missing source files:\n  ${missing.join('\n  ')}`);
    process.exit(1);
  }
  const merged = parts
    .map(part => {
      const body = fs.readFileSync(path.join(deliverableDir, part), 'utf8').trim();
      // File names become section markers so instructions that reference
      // "01-doctrine-architect.md" still resolve inside a bundle.
      return `<!-- ===== FILE: ${path.basename(part)} ===== -->\n\n${body}`;
    })
    .join('\n\n---\n\n');
  fs.writeFileSync(
    path.join(chatgptDir, bundleName),
    `${merged}\n`,
  );
}
console.log(`for-chatgpt/ regenerated (${Object.keys(CHATGPT_BUNDLES).length} bundles).`);

/* ---- 4. Stage + zip ------------------------------------------------------ */

const stagingRoot = path.join(outDir, '.staging');
const stagingDir = path.join(stagingRoot, product.rootFolder);
fs.rmSync(stagingRoot, { recursive: true, force: true });
fs.mkdirSync(stagingDir, { recursive: true });

for (const rel of shippedFiles()) {
  const dest = path.join(stagingDir, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(deliverableDir, rel), dest);
}

const zipPath = path.join(outDir, product.zipName);
fs.rmSync(zipPath, { force: true });
// -X strips extended attributes; macOS/Linux only, matching the dev machines.
execFileSync('zip', ['-r', '-X', '-q', zipPath, product.rootFolder], { cwd: stagingRoot });
fs.rmSync(stagingRoot, { recursive: true, force: true });

const sizeKb = Math.round(fs.statSync(zipPath).size / 1024);
console.log(`\nPackaged: ${path.relative(repoRoot, zipPath)} (${sizeKb} KB)`);

/* ---- 5. Upload command --------------------------------------------------- */

console.log(`\nUpload with:\n  wrangler r2 object put mustafaalfredji-products/${product.r2Key} --file ${path.relative(repoRoot, zipPath)} --remote\n`);

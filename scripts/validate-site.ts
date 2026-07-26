#!/usr/bin/env npx tsx
/**
 * Pre-build validation harness.
 *
 * Catches the regressions LLM edits most often introduce — missing
 * frontmatter, broken internal links, empty alt text, missing heroes —
 * before `astro build` spends time on a broken tree.
 *
 * Usage:
 *   npm run validate
 *   npm run validate:strict   # also fail on warnings
 */
import { validateBlogFrontmatter, validateBlogHeroImages, validateBlogInternalLinks } from './validators/blog-content.ts';
import { validateImageAltText } from './validators/image-alt-text.ts';
import { printReport, type ValidatorResult } from './validators/shared.ts';
import { validateSiteAssets } from './validators/site-assets.ts';

const STRICT = process.argv.includes('--strict');

async function run(): Promise<ValidatorResult[]> {
  console.log('Validating site...');
  return [
    await validateSiteAssets(),
    await validateBlogFrontmatter(),
    await validateBlogHeroImages(),
    await validateBlogInternalLinks(),
    ...(await validateImageAltText()),
  ];
}

const results = await run();
printReport(results);

const allIssues = results.flatMap(result => result.issues);
const errors = allIssues.filter(issue => issue.level === 'error');
const warnings = allIssues.filter(issue => issue.level === 'warn');

if (errors.length > 0) {
  process.exit(1);
}
if (STRICT && warnings.length > 0) {
  process.exit(1);
}

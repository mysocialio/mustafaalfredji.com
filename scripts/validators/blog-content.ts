/**
 * Blog content validators: frontmatter completeness, hero images, and
 * in-body internal links.
 */
import path from 'node:path';

import { BLOG_HUBS } from '../../src/consts/hubs.ts';
import { BLOG_INTENTS } from '../../src/consts/intents.ts';

import {
  buildKnownRoutes,
  createIssueCollector,
  fileExists,
  listBlogPostFiles,
  readPost,
  type ValidatorResult,
} from './shared.ts';

const MAX_TITLE_LENGTH = 70;
const MAX_DESCRIPTION_LENGTH = 160;
const MIN_DESCRIPTION_LENGTH = 50;

const VALID_HUBS = new Set<string>(BLOG_HUBS);
const VALID_INTENTS = new Set<string>(BLOG_INTENTS);

export async function validateBlogFrontmatter(): Promise<ValidatorResult> {
  const { issues, error, warn } = createIssueCollector();
  const posts = await listBlogPostFiles();

  for (const post of posts) {
    const { frontmatter } = await readPost(post.filePath);
    const file = post.relativePath;

    if (frontmatter.draft) continue;

    if (!frontmatter.title) error(file, 'missing title');
    else if (frontmatter.title.length > MAX_TITLE_LENGTH) {
      warn(file, `title is ${frontmatter.title.length} chars (aim for ≤ ${MAX_TITLE_LENGTH})`);
    }

    if (!frontmatter.description) error(file, 'missing description');
    else {
      if (frontmatter.description.length < MIN_DESCRIPTION_LENGTH) {
        warn(
          file,
          `description is ${frontmatter.description.length} chars (aim for ≥ ${MIN_DESCRIPTION_LENGTH})`,
        );
      }
      if (frontmatter.description.length > MAX_DESCRIPTION_LENGTH) {
        warn(
          file,
          `description is ${frontmatter.description.length} chars (aim for ≤ ${MAX_DESCRIPTION_LENGTH})`,
        );
      }
    }

    if (!frontmatter.pubDate) error(file, 'missing pubDate');
    if (!frontmatter.heroImage) error(file, 'missing heroImage');
    if (!frontmatter.heroAlt) error(file, 'missing heroAlt');

    const hubs = frontmatter.hubs;
    if (!Array.isArray(hubs) || hubs.length === 0) {
      error(file, 'hubs must be a non-empty list');
    } else {
      for (const hub of hubs) {
        if (!VALID_HUBS.has(hub)) {
          error(file, `unknown hub "${hub}" — see src/consts/hubs.ts`);
        }
      }
    }

    if (frontmatter.intent && !VALID_INTENTS.has(frontmatter.intent)) {
      error(file, `unknown intent "${frontmatter.intent}" — see src/consts/intents.ts`);
    }

    if (Array.isArray(frontmatter.quickAnswers)) {
      if (frontmatter.quickAnswers.length > 5) {
        error(file, 'quickAnswers may have at most 5 entries');
      }
      for (const [index, item] of frontmatter.quickAnswers.entries()) {
        if (!item.question || !item.answer) {
          error(file, `quickAnswers[${index}] needs both question and answer`);
        }
      }
    }
  }

  return { name: 'Blog Frontmatter', issues };
}

export async function validateBlogHeroImages(): Promise<ValidatorResult> {
  const { issues, error } = createIssueCollector();
  const posts = await listBlogPostFiles();

  for (const post of posts) {
    const { frontmatter } = await readPost(post.filePath);
    if (frontmatter.draft || !frontmatter.heroImage) continue;

    // Colocated images are relative paths like `./hero.svg`.
    const heroPath = path.resolve(path.dirname(post.filePath), frontmatter.heroImage);
    if (!(await fileExists(heroPath))) {
      error(post.relativePath, `heroImage not found: ${frontmatter.heroImage}`);
    }
  }

  return { name: 'Blog Hero Images', issues };
}

export async function validateBlogInternalLinks(): Promise<ValidatorResult> {
  const { issues, error } = createIssueCollector();
  const knownRoutes = await buildKnownRoutes();
  const posts = await listBlogPostFiles();

  for (const post of posts) {
    const { frontmatter, body, frontmatterLineCount } = await readPost(post.filePath);
    if (frontmatter.draft) continue;

    const lines = body.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i] ?? '';
      const lineNum = frontmatterLineCount + i + 1;

      const markdownLinks = [...line.matchAll(/\[(?:[^\]]*)\]\((\/[^)#?\s]+)[^)]*\)/g)];
      const hrefLinks = [...line.matchAll(/href=["'](\/[^"'#?]*)["']/g)];

      for (const match of [...markdownLinks, ...hrefLinks]) {
        const href = match[1];
        if (!href || href.startsWith('//') || href.startsWith('/_astro/')) continue;

        const normalized = href.endsWith('/') || /\.[a-z0-9]+$/i.test(href) ? href : `${href}/`;
        if (!knownRoutes.has(normalized) && !knownRoutes.has(href)) {
          error(post.relativePath, `broken internal link: ${href}`, lineNum);
        }
      }
    }
  }

  return { name: 'Blog Internal Links', issues };
}

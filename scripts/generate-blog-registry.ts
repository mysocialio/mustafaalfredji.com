#!/usr/bin/env npx tsx
/**
 * Generate `.cursor/blog-registry.txt` — a pipe-delimited catalog of every
 * published post so an agent can pick valid internal links without reading
 * every MDX file.
 *
 * Format: `slug | title | hubs | intent`
 *
 * Run via `npm run blog:registry`. Re-run after adding or renaming posts.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import { BLOG_HUBS, HUB_META } from '../src/consts/hubs.ts';
import { BLOG_INTENTS } from '../src/consts/intents.ts';
import { listBlogPostFiles, readPost } from './validators/shared.ts';

const OUTPUT_PATH = path.resolve('.cursor/blog-registry.txt');

type PostLine = {
  slug: string;
  title: string;
  hubs: string[];
  intent: string;
};

async function run() {
  const files = await listBlogPostFiles();
  const posts: PostLine[] = [];

  for (const file of files) {
    const { frontmatter } = await readPost(file.filePath);
    if (frontmatter.draft) continue;

    posts.push({
      slug: file.slug,
      title: frontmatter.title ?? file.slug,
      hubs: Array.isArray(frontmatter.hubs) ? frontmatter.hubs : [],
      intent: typeof frontmatter.intent === 'string' ? frontmatter.intent : 'essay',
    });
  }

  posts.sort((a, b) => a.title.localeCompare(b.title));

  const today = new Date().toISOString().slice(0, 10);
  const lines: string[] = [
    '# Blog Registry',
    `# ${posts.length} posts | Generated: ${today}`,
    '# Format: slug | title | hubs | intent',
    '# URL pattern: /blog/{slug}/',
    '# Hub pages: /blog/hub/{hub}/',
    '',
  ];

  for (const post of posts) {
    const hubs = post.hubs.join(',') || '-';
    lines.push(`${post.slug} | ${post.title} | ${hubs} | ${post.intent}`);
  }

  lines.push('', '# Hubs (slug | label)');
  for (const hub of BLOG_HUBS) {
    lines.push(`${hub} | ${HUB_META[hub].label}`);
  }

  lines.push('', '# Intents');
  for (const intent of BLOG_INTENTS) {
    lines.push(intent);
  }
  lines.push('');

  mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, lines.join('\n'));

  console.log(`Blog registry generated: ${posts.length} posts → ${path.relative(process.cwd(), OUTPUT_PATH)}`);
}

await run();

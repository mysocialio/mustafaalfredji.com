/**
 * Catch `<img>` / `<Image>` / MDX `<Figure>` markup that is missing alt text.
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

import {
  FEATURES_DIR,
  createIssueCollector,
  fileExists,
  listBlogPostFiles,
  type ValidatorResult,
} from './shared.ts';

async function walk(dir: string, extensions: string[]): Promise<string[]> {
  if (!(await fileExists(dir))) return [];
  const out: string[] = [];
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await walk(full, extensions)));
      continue;
    }
    if (extensions.some(ext => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }

  return out;
}

/**
 * Pull each opening tag of `tagName` (possibly spanning lines) so multi-line
 * Astro components like `<Image\n  alt={…}\n/>` are judged as a whole.
 */
function openingTags(content: string, tagName: string): Array<{ tag: string; line: number }> {
  const results: Array<{ tag: string; line: number }> = [];
  // Case-sensitive: we want the Astro component `<Image>`, not the HTML `<img>` /
  // `<figure>` elements that intentionally use different casing.
  const pattern = new RegExp(`<${tagName}\\b[\\s\\S]*?>`, 'g');
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(content)) !== null) {
    const before = content.slice(0, match.index);
    const line = before.split('\n').length;
    results.push({ tag: match[0], line });
  }
  return results;
}

function checkContent(
  file: string,
  content: string,
  collector: ReturnType<typeof createIssueCollector>,
) {
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? '';
    const lineNum = i + 1;

    if (/<img\b(?![^>]*\balt=)/i.test(line)) {
      collector.error(file, 'img tag missing alt attribute', lineNum);
    }

    if (/!\[\s*\]\(/g.test(line)) {
      collector.warn(file, 'markdown image with empty alt text', lineNum);
    }
  }

  for (const tagName of ['Figure', 'Image'] as const) {
    for (const { tag, line } of openingTags(content, tagName)) {
      if (!/\balt=/.test(tag)) {
        collector.error(file, `${tagName} missing alt prop`, line);
      }
    }
  }
}

export async function validateImageAltText(): Promise<ValidatorResult[]> {
  const componentCollector = createIssueCollector();
  const blogCollector = createIssueCollector();

  const componentFiles = await walk(FEATURES_DIR, ['.astro', '.tsx', '.jsx']);
  const sharedComponents = path.join(process.cwd(), 'src/components');
  componentFiles.push(...(await walk(sharedComponents, ['.astro', '.tsx', '.jsx'])));

  for (const file of componentFiles) {
    // Skip the MDX component definitions themselves — they *declare* the alt
    // prop; missing alt on a call site is what we care about.
    if (file.includes(`${path.sep}components${path.sep}mdx${path.sep}`)) continue;
    const content = await readFile(file, 'utf-8');
    checkContent(path.relative(process.cwd(), file), content, componentCollector);
  }

  const posts = await listBlogPostFiles();
  for (const post of posts) {
    const content = await readFile(post.filePath, 'utf-8');
    checkContent(post.relativePath, content, blogCollector);
  }

  return [
    { name: 'Component Image Alt Text', issues: componentCollector.issues },
    { name: 'Blog Image Alt Text', issues: blogCollector.issues },
  ];
}

/**
 * Shared helpers for the pre-build validation harness.
 *
 * Validators never import Astro runtime APIs — they read the filesystem so
 * they can run before `astro build` and catch the regressions LLM edits most
 * often introduce (broken links, missing frontmatter, empty alt text).
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

export const ROOT = process.cwd();
export const BLOG_CONTENT_DIR = path.join(ROOT, 'src/content/blog');
export const PUBLIC_DIR = path.join(ROOT, 'public');
export const FEATURES_DIR = path.join(ROOT, 'src/features');
export const PAGES_DIR = path.join(ROOT, 'src/pages');

export type Issue = {
  level: 'error' | 'warn';
  file: string;
  message: string;
  line?: number;
};

export type ValidatorResult = {
  name: string;
  issues: Issue[];
};

export function createIssueCollector() {
  const issues: Issue[] = [];

  return {
    issues,
    error(file: string, message: string, line?: number) {
      issues.push({ level: 'error', file, message, line });
    },
    warn(file: string, message: string, line?: number) {
      issues.push({ level: 'warn', file, message, line });
    },
  };
}

export async function fileExists(target: string): Promise<boolean> {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

export type Frontmatter = {
  title?: string;
  description?: string;
  pubDate?: string;
  updatedDate?: string;
  heroImage?: string;
  heroAlt?: string;
  hubs?: string[];
  intent?: string;
  draft?: boolean;
  quickAnswers?: Array<{ question?: string; answer?: string }>;
  [key: string]: unknown;
};

/**
 * Lightweight YAML frontmatter parser. Handles the scalar and list shapes we
 * use in blog posts; not a general YAML implementation.
 */
export function parseFrontmatter(content: string): {
  frontmatter: Frontmatter;
  body: string;
  frontmatterLineCount: number;
} {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match || match[1] === undefined) {
    return { frontmatter: {}, body: content, frontmatterLineCount: 0 };
  }

  const raw = match[1];
  const body = content.slice(match[0].length);
  const frontmatterLineCount = match[0].split('\n').length;
  const data: Record<string, unknown> = {};

  let currentListKey: string | null = null;
  let currentList: string[] = [];
  let currentObjectKey: string | null = null;
  let currentObjectList: Array<Record<string, string>> = [];
  let currentObject: Record<string, string> | null = null;

  const flushList = () => {
    if (currentListKey) {
      data[currentListKey] = currentList;
      currentListKey = null;
      currentList = [];
    }
  };

  const flushObjectList = () => {
    if (currentObject) {
      currentObjectList.push(currentObject);
      currentObject = null;
    }
    if (currentObjectKey) {
      data[currentObjectKey] = currentObjectList;
      currentObjectKey = null;
      currentObjectList = [];
    }
  };

  for (const line of raw.split('\n')) {
    const objectItem = line.match(/^\s+-\s+(\w+):\s*(.*)$/);
    if (objectItem && currentObjectKey) {
      if (currentObject) currentObjectList.push(currentObject);
      currentObject = {
        [objectItem[1] ?? '']: (objectItem[2] ?? '').replace(/^["']|["']$/g, '').trim(),
      };
      continue;
    }

    const objectField = line.match(/^\s{4,}(\w+):\s*(.*)$/);
    if (objectField && currentObject) {
      currentObject[objectField[1] ?? ''] = (objectField[2] ?? '')
        .replace(/^["']|["']$/g, '')
        .trim();
      continue;
    }

    const listItem = line.match(/^\s+-\s+(.+)/);
    if (listItem && currentListKey) {
      currentList.push((listItem[1] ?? '').replace(/^["']|["']$/g, '').trim());
      continue;
    }

    flushList();
    if (currentObjectKey && !line.startsWith(' ') && currentObject) {
      flushObjectList();
    }

    const kv = line.match(/^(\w[\w]*):\s*(.*)$/);
    if (!kv) continue;

    const key = kv[1] ?? '';
    const value = (kv[2] ?? '').trim();

    if (value === '') {
      if (key === 'quickAnswers') {
        currentObjectKey = key;
        currentObjectList = [];
        currentObject = null;
      } else {
        currentListKey = key;
        currentList = [];
      }
    } else if (value === 'true' || value === 'false') {
      data[key] = value === 'true';
    } else {
      data[key] = value.replace(/^["']|["']$/g, '');
    }
  }

  flushList();
  flushObjectList();

  return { frontmatter: data as Frontmatter, body, frontmatterLineCount };
}

/** Walk `src/content/blog/{slug}/index.mdx` and return every post path. */
export async function listBlogPostFiles(): Promise<
  Array<{ slug: string; filePath: string; relativePath: string }>
> {
  const entries = await readdir(BLOG_CONTENT_DIR, { withFileTypes: true });
  const posts: Array<{ slug: string; filePath: string; relativePath: string }> = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const filePath = path.join(BLOG_CONTENT_DIR, entry.name, 'index.mdx');
    if (!(await fileExists(filePath))) continue;
    posts.push({
      slug: entry.name,
      filePath,
      relativePath: `src/content/blog/${entry.name}/index.mdx`,
    });
  }

  return posts.sort((a, b) => a.slug.localeCompare(b.slug));
}

export async function readPost(filePath: string): Promise<{
  content: string;
  frontmatter: Frontmatter;
  body: string;
  frontmatterLineCount: number;
}> {
  const content = await readFile(filePath, 'utf-8');
  const parsed = parseFrontmatter(content);
  return { content, ...parsed };
}

/**
 * Known internal routes, used to validate in-body links. Built from the
 * page tree, hub constants, and published post slugs — not from a build.
 */
export async function buildKnownRoutes(): Promise<Set<string>> {
  const routes = new Set<string>(['/', '/blog/', '/404', '/rss.xml']);

  const posts = await listBlogPostFiles();
  for (const post of posts) {
    const { frontmatter } = await readPost(post.filePath);
    if (frontmatter.draft) continue;
    routes.add(`/blog/${post.slug}/`);
  }

  // Hub archives — values come from the consts file so renaming a hub here
  // is reflected without re-parsing TypeScript.
  const hubsSource = await readFile(path.join(ROOT, 'src/consts/hubs.ts'), 'utf-8');
  for (const match of hubsSource.matchAll(/'([a-z0-9-]+)'/g)) {
    const hub = match[1];
    if (!hub || hub === 'as' || hub === 'const') continue;
    routes.add(`/blog/hub/${hub}/`);
  }

  return routes;
}

export function printReport(results: ValidatorResult[]): void {
  let errors = 0;
  let warnings = 0;

  for (const result of results) {
    if (result.issues.length === 0) {
      console.log(`  ✓ ${result.name}`);
      continue;
    }

    console.log(`\n  ${result.name}`);
    for (const issue of result.issues) {
      const where = issue.line ? `${issue.file}:${issue.line}` : issue.file;
      const mark = issue.level === 'error' ? '✗' : '!';
      console.log(`    ${mark} [${issue.level}] ${where} — ${issue.message}`);
      if (issue.level === 'error') errors += 1;
      else warnings += 1;
    }
  }

  console.log(`\n${errors} error(s), ${warnings} warning(s)`);
}

/**
 * Sitemap enrichment: real `lastmod` dates for blog posts plus
 * priority/changefreq per route pattern.
 *
 * Imported by `astro.config.mjs`, which runs before the content layer
 * exists — so post dates are read straight from the MDX frontmatter on disk
 * rather than through `astro:content`.
 */
import { ChangeFreqEnum, type SitemapItem } from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

const BLOG_DIR = path.resolve('src/content/blog');

function frontmatterDate(source: string, field: string): Date | undefined {
  const match = source.match(new RegExp(`^${field}:\\s*['"]?([^'"\\n]+)['"]?\\s*$`, 'm'));
  if (!match?.[1]) return undefined;
  const date = new Date(match[1].trim());
  return Number.isNaN(date.getTime()) ? undefined : date;
}

/** Map of post slug → last substantive change (updatedDate, else pubDate). */
export function loadBlogLastmodMap(): Map<string, Date> {
  const map = new Map<string, Date>();
  if (!fs.existsSync(BLOG_DIR)) return map;

  for (const entry of fs.readdirSync(BLOG_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const file = path.join(BLOG_DIR, entry.name, 'index.mdx');
    if (!fs.existsSync(file)) continue;
    const source = fs.readFileSync(file, 'utf8');
    const lastmod = frontmatterDate(source, 'updatedDate') ?? frontmatterDate(source, 'pubDate');
    if (lastmod) map.set(entry.name, lastmod);
  }

  return map;
}

/**
 * Assigns crawl hints by route pattern:
 * - `/` — the site root, highest priority
 * - `/blog/` — the index, revisited often as posts land
 * - `/blog/hub/…`, `/blog/page/…` — archive pages, lower value
 * - `/blog/{slug}/` — posts, with real lastmod from frontmatter
 */
export function serializeSitemapItem(
  item: SitemapItem,
  lastmodMap: Map<string, Date>,
): SitemapItem {
  const pathname = new URL(item.url).pathname;

  if (pathname === '/') {
    return { ...item, priority: 1.0, changefreq: ChangeFreqEnum.MONTHLY };
  }

  if (pathname === '/blog/') {
    return { ...item, priority: 0.8, changefreq: ChangeFreqEnum.WEEKLY };
  }

  if (/^\/blog\/(hub|page)\//.test(pathname)) {
    return { ...item, priority: 0.5, changefreq: ChangeFreqEnum.WEEKLY };
  }

  const postMatch = pathname.match(/^\/blog\/([^/]+)\/$/);
  if (postMatch?.[1]) {
    const lastmod = lastmodMap.get(postMatch[1]);
    return {
      ...item,
      priority: 0.7,
      changefreq: ChangeFreqEnum.MONTHLY,
      ...(lastmod ? { lastmod: lastmod.toISOString() } : {}),
    };
  }

  return item;
}

/**
 * Queries over the blog collection: the only place that knows how posts are
 * filtered, sorted, and paginated.
 */
import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

import type { BlogHub } from '@/consts/hubs';

export type BlogPost = CollectionEntry<'blog'>;

export const PAGE_SIZE = 10;

/** The date a post should be judged by: last substantive edit, else publish. */
export function postDate(post: BlogPost): Date {
  return post.data.updatedDate ?? post.data.pubDate;
}

/**
 * All visible posts, newest first. Drafts render in dev so they can be
 * previewed, and disappear from production builds.
 */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );
  return posts.sort((a, b) => postDate(b).getTime() - postDate(a).getTime());
}

export function getPostsByHub(posts: BlogPost[], hub: BlogHub): BlogPost[] {
  return posts.filter(post => post.data.hubs.includes(hub));
}

export type PaginatedPosts = {
  posts: BlogPost[];
  page: number;
  totalPages: number;
  total: number;
};

export function paginatePosts(
  posts: BlogPost[],
  page: number,
  pageSize: number = PAGE_SIZE,
): PaginatedPosts {
  const totalPages = Math.max(1, Math.ceil(posts.length / pageSize));
  const clamped = Math.min(Math.max(1, page), totalPages);
  const start = (clamped - 1) * pageSize;
  return {
    posts: posts.slice(start, start + pageSize),
    page: clamped,
    totalPages,
    total: posts.length,
  };
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

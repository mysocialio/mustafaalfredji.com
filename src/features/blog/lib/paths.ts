/**
 * URL builders for every blog route. Nothing else in the codebase is allowed
 * to hand-assemble a blog URL, so route changes stay one-file edits.
 *
 * Paths carry trailing slashes to match the static directory-format build
 * and the sitemap.
 */
import type { BlogHub } from '@/consts/hubs';

export const blogPath = {
  index(): string {
    return '/blog/';
  },
  /** Page 1 is the index itself; deeper pages live under /blog/page/N/. */
  page(page: number): string {
    return page <= 1 ? '/blog/' : `/blog/page/${page}/`;
  },
  post(id: string): string {
    return `/blog/${id}/`;
  },
  hub(hub: BlogHub): string {
    return `/blog/hub/${hub}/`;
  },
};

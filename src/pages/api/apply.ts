/**
 * `POST /api/apply` — the site's only server-rendered route.
 *
 * `prerender` MUST be declared literally here. Astro reads it with static
 * analysis and cannot follow it through a re-export: writing
 * `export { POST, prerender } from '...'` makes it treat `prerender` as just
 * another handler, prerender this endpoint at build time, and ship a static
 * file that answers nothing. The build says so out loud if that happens:
 *
 *   [router] No API Route handler exists for the method "GET" for the route
 *   "/api/apply". Found handlers: "POST", "prerender"
 */
export const prerender = false;

export { POST } from '@/features/funnel/api/apply';

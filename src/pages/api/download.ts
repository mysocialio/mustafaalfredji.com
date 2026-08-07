/**
 * `GET /api/download` — verified digital product delivery.
 *
 * `prerender` MUST be declared literally here. Astro reads it with static
 * analysis and cannot follow it through a re-export: writing
 * `export { GET, prerender } from '...'` makes it treat `prerender` as just
 * another handler, prerender this endpoint at build time, and ship a static
 * file that answers nothing. See `src/pages/api/apply.ts` for the original
 * warning and the build error it produces.
 */
export const prerender = false;

export { GET } from '@/features/products/api/download';

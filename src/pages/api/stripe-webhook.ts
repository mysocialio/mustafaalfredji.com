/**
 * `POST /api/stripe-webhook` — Stripe event receiver for fulfillment email.
 *
 * `prerender` MUST be declared literally here. Astro reads it with static
 * analysis and cannot follow it through a re-export — see
 * `src/pages/api/apply.ts` for the original warning and the build error a
 * re-exported `prerender` produces.
 */
export const prerender = false;

export { POST } from '@/features/products/api/stripe-webhook';

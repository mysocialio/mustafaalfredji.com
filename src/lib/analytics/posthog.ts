/**
 * PostHog browser client — the only place analytics is initialized.
 *
 * `posthog-js` is loaded through a dynamic import so the bundle is never
 * downloaded when `PUBLIC_POSTHOG_KEY` is unset (local development, previews,
 * forks). Both the layout's init script and any React island import this
 * module, so they share a single instance through the same Vite chunk.
 */

import type { PostHog } from 'posthog-js';

import type { EventName, EventProperties } from '@/lib/analytics/events';

const DEFAULT_HOST = 'https://eu.i.posthog.com';

let instance: PostHog | null = null;
let pending: Promise<PostHog | null> | null = null;

async function load(): Promise<PostHog | null> {
  const key = import.meta.env.PUBLIC_POSTHOG_KEY;
  if (!key) return null;

  // The key lives in the same .env used for production builds, so gate on
  // hostname rather than key presence: local dev must never pollute the
  // production project's data.
  const { hostname } = window.location;
  if (hostname === 'localhost' || hostname === '127.0.0.1') return null;

  const { default: posthog } = await import('posthog-js');

  posthog.init(key, {
    api_host: import.meta.env.PUBLIC_POSTHOG_HOST ?? DEFAULT_HOST,
    // Pageviews are the primary metric for a static content site, so they stay
    // on. Autocapture stays off: events should be declared in `events.ts`
    // rather than inferred from every click in the DOM.
    capture_pageview: true,
    capture_pageleave: true,
    autocapture: false,
    persistence: 'localStorage+cookie',
  });

  return posthog;
}

/** Initialize analytics once. Safe to call repeatedly and on every page. */
export function initAnalytics(): Promise<PostHog | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (instance) return Promise.resolve(instance);
  if (pending) return pending;

  pending = load()
    .then((client) => {
      instance = client;
      return client;
    })
    .catch(() => null);

  return pending;
}

/** Send a declared event. Never throws — analytics must not break the page. */
export async function trackEvent(
  event: EventName,
  properties?: EventProperties,
): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const client = await initAnalytics();
    client?.capture(event, properties);
  } catch {
    // Swallowed on purpose: a failed beacon is never worth a broken page.
  }
}

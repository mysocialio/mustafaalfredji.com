/// <reference path="../.astro/types.d.ts" />

/**
 * Build-time environment variables.
 *
 * `PUBLIC_*` values are inlined into the browser bundle by Vite. The
 * unprefixed ones below are server-only secrets read by `/api/apply`, the
 * single server-rendered route — they are baked into the Worker at build time
 * and must never gain a `PUBLIC_` prefix. Keep in sync with `.env.example`.
 */
interface ImportMetaEnv {
  /** Canonical origin. Drives canonical links, Open Graph URLs, and sitemap. */
  readonly PUBLIC_SITE_URL: string | undefined;
  /** PostHog project API key. Analytics no-op when unset. */
  readonly PUBLIC_POSTHOG_KEY: string | undefined;
  /** PostHog ingestion host. Defaults to the EU cloud. */
  readonly PUBLIC_POSTHOG_HOST: string | undefined;
  /** Meta (Facebook) Pixel ID. Consent-gated; no-op when unset. */
  readonly PUBLIC_META_PIXEL_ID: string | undefined;

  /* --- Server-only: `/api/apply`. Never expose these to the browser. --- */

  /** Resend API key. Without it the application form returns an error. */
  readonly RESEND_API_KEY: string | undefined;
  /** Verified Resend sender, e.g. `Mustafa <hello@mustafaalfredji.com>`. */
  readonly APPLY_FROM_EMAIL: string | undefined;
  /** Inbox for applications. Defaults to mustafa@mysocial.io. */
  readonly APPLY_TO_EMAIL: string | undefined;
  /** Meta Conversions API access token — a write credential for the ad account. */
  readonly META_CONVERSIONS_API_TOKEN: string | undefined;
  /** Graph API version for CAPI calls. Defaults to v23.0. */
  readonly META_GRAPH_API_VERSION: string | undefined;
  /** Set only while using Events Manager → Test Events. Remove for real traffic. */
  readonly META_TEST_EVENT_CODE: string | undefined;

  /* --- Server-only: `/api/download` + `/api/stripe-webhook`. --- */

  /** Restricted Stripe key (read Checkout Sessions). `sk_test_…` locally. */
  readonly STRIPE_SECRET_KEY: string | undefined;
  /** Signing secret for the Stripe webhook endpoint (`whsec_…`). */
  readonly STRIPE_WEBHOOK_SECRET: string | undefined;
  /** Price ID of the Brand Doctrine System one-time price (`price_…`). */
  readonly STRIPE_PRICE_BRAND_DOCTRINE: string | undefined;
  /** Price ID of the Threads Growth System one-time price (`price_…`). */
  readonly STRIPE_PRICE_THREADS_GROWTH_SYSTEM: string | undefined;
  /** Private URL of the unlisted Threads Growth System GPT. Server-only. */
  readonly GPT_URL_THREADS_GROWTH_SYSTEM: string | undefined;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

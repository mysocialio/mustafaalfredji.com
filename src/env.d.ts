/// <reference path="../.astro/types.d.ts" />

/**
 * Build-time environment variables.
 *
 * Only `PUBLIC_*` values exist here: the site is fully static, so Vite inlines
 * these into the bundle and nothing is read at runtime. Keep in sync with
 * `.env.example`.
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
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

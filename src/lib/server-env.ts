/**
 * Server-only secrets, read at runtime rather than baked at build time.
 *
 * This exists because of a failure mode that is invisible until production.
 * Vite statically replaces `import.meta.env.FOO` for non-`PUBLIC_` variables
 * at build time, so on a machine without the secret it compiles to
 * `undefined` — and the `if (!apiKey) return` guard around it gets
 * constant-folded, deleting the real work as dead code. The deployed Worker
 * then fails forever and `wrangler secret put` cannot fix it, because the
 * code that would have read the secret is no longer in the bundle.
 *
 * Cloudflare exposes vars, secrets and bindings through the `cloudflare:workers`
 * module. (`Astro.locals.runtime.env` did the same job until Astro v6 removed
 * it — if you find that spelling in a tutorial, it is out of date.) Reading
 * from there keeps the branch alive in the bundle and makes
 * `wrangler secret put` the single home for production secrets.
 */

/** The server-only names this site expects. All optional: absence is handled. */
export type ServerEnvKey =
  | 'RESEND_API_KEY'
  | 'APPLY_FROM_EMAIL'
  | 'APPLY_TO_EMAIL'
  | 'META_CONVERSIONS_API_TOKEN'
  | 'META_GRAPH_API_VERSION'
  | 'META_TEST_EVENT_CODE'
  | 'PUBLIC_META_PIXEL_ID'
  | 'STRIPE_SECRET_KEY'
  | 'STRIPE_WEBHOOK_SECRET'
  | 'STRIPE_PRICE_BRAND_DOCTRINE'
  | 'STRIPE_PRICE_THREADS_GROWTH_SYSTEM'
  | 'STRIPE_PRICE_HOOK_VAULT'
  | 'STRIPE_PRICE_CREATOR_GROWTH_STACK'
  | 'GPT_URL_THREADS_GROWTH_SYSTEM';

/** Resolved once per isolate; `null` means "not running on Workers". */
let cachedWorkerEnv: Record<string, unknown> | null | undefined;

async function workerEnv(): Promise<Record<string, unknown> | null> {
  if (cachedWorkerEnv !== undefined) return cachedWorkerEnv;
  try {
    // Dynamic + guarded: `cloudflare:workers` is a virtual module that only
    // resolves inside workerd, so a static import would break any context
    // that is not the Worker (scripts, tests, a plain node run).
    // The specifier is built at runtime so TypeScript does not try to resolve
    // a virtual module that only exists inside workerd, and so bundlers leave
    // the guarded import alone rather than failing the build on it.
    const specifier = 'cloudflare:workers';
    const module = (await import(/* @vite-ignore */ specifier)) as {
      env?: Record<string, unknown>;
    };
    cachedWorkerEnv = module.env ?? null;
  } catch {
    cachedWorkerEnv = null;
  }
  return cachedWorkerEnv;
}

/**
 * The subset of Cloudflare's `R2Bucket` interface this site uses. Typed inline
 * so a single `get` call does not pull in `@cloudflare/workers-types`.
 */
export type ProductFilesBucket = {
  get(key: string): Promise<{
    body: ReadableStream;
    size: number;
    httpEtag: string;
  } | null>;
};

/**
 * Named Worker bindings (wrangler.toml), which live on the same
 * `cloudflare:workers` env object as secrets. Returns `undefined` off-Workers —
 * callers must treat a missing binding as "not configured", same as a missing
 * secret.
 */
export async function serverBinding(name: 'PRODUCT_FILES'): Promise<ProductFilesBucket | undefined> {
  const binding = (await workerEnv())?.[name];
  return binding ? (binding as ProductFilesBucket) : undefined;
}

/**
 * Prefers the Cloudflare runtime value, falls back to the build-time one so
 * `astro dev` still works from a local `.env`.
 */
export async function serverEnv(key: ServerEnvKey): Promise<string | undefined> {
  const fromRuntime = (await workerEnv())?.[key];
  if (typeof fromRuntime === 'string' && fromRuntime.length > 0) return fromRuntime;

  // Indexed access, never `import.meta.env.RESEND_API_KEY` directly: it is the
  // static member expression that Vite inlines. Going through a variable key
  // leaves the lookup in the bundle instead of folding it away.
  const buildTime = (import.meta.env as unknown as Record<string, unknown>)[key];
  return typeof buildTime === 'string' && buildTime.length > 0 ? buildTime : undefined;
}

/**
 * Stripe helpers for digital product fulfillment.
 *
 * Raw `fetch` against the Stripe REST API, no SDK — same reasoning as
 * `meta-capi.ts`: one endpoint does not justify a dependency, and the official
 * SDK assumes Node APIs that workerd does not provide. Signature verification
 * uses Web Crypto for the same reason.
 *
 * The security model has no database and no accounts: a Checkout Session ID
 * (`cs_live_…`) is an unguessable capability that proves exactly one purchase.
 * `/api/download` re-verifies it against Stripe on every request, so the only
 * way to a product file is a session Stripe says was paid — and paid for the
 * matching price, so one product's receipt cannot download another.
 */

import { serverEnv, type ServerEnvKey } from '@/lib/server-env';

/** The narrow slice of a Checkout Session this site reads. */
export type CheckoutSession = {
  id: string;
  payment_status: string;
  customer_details?: { email?: string | null; name?: string | null } | null;
  line_items?: { data?: { price?: { id?: string | null } | null }[] | null } | null;
};

/**
 * How a paid session turns into the thing the buyer bought:
 * - `r2`: stream a zip from the private PRODUCT_FILES bucket.
 * - `redirect`: 302 to a private URL held in env (e.g. an unlisted custom
 *   GPT) — the URL itself never appears in client code or the repo.
 */
export type FulfillmentDelivery =
  | { kind: 'r2'; r2Key: string; filename: string }
  | { kind: 'redirect'; urlEnvKey: ServerEnvKey };

/**
 * One deliverable inside a purchase. Single-product entries have exactly one;
 * a bundle has several, and each is fetched independently so updating one
 * item never touches the others.
 */
export type FulfillmentItem = {
  /** Stable id — appears in the download URL as `?item=`. Never renamed. */
  id: string;
  /** What the buyer sees on the button, e.g. "The Hook Vault". */
  label: string;
  delivery: FulfillmentDelivery;
};

/**
 * One entry per sellable *price* — a bundle is its own entry, not a reference
 * to the products inside it, so its contents can change without reissuing
 * anyone's receipt. Price IDs live in env, not here, because test and live
 * mode issue different `price_…` IDs for the same product.
 */
export type FulfillmentEntry = {
  productSlug: string;
  productName: string;
  priceEnvKey: ServerEnvKey;
  items: readonly FulfillmentItem[];
  /** The permanent re-access page the fulfillment email links to. */
  thanksPath: string;
};

const BRAND_DOCTRINE_ITEM: FulfillmentItem = {
  id: 'brand-doctrine',
  label: 'The Brand Doctrine System',
  delivery: {
    kind: 'r2',
    r2Key: 'brand-doctrine/the-brand-doctrine-system.zip',
    filename: 'the-brand-doctrine-system.zip',
  },
};

const THREADS_ITEM: FulfillmentItem = {
  id: 'threads-growth-system',
  label: 'The Threads Growth System',
  delivery: { kind: 'redirect', urlEnvKey: 'GPT_URL_THREADS_GROWTH_SYSTEM' },
};

const HOOK_VAULT_ITEM: FulfillmentItem = {
  id: 'hook-vault',
  label: 'The Hook Vault',
  delivery: {
    kind: 'r2',
    r2Key: 'hook-vault/the-hook-vault.zip',
    filename: 'the-hook-vault.zip',
  },
};

export const FULFILLMENT: readonly FulfillmentEntry[] = [
  {
    productSlug: 'brand-doctrine',
    productName: 'The Brand Doctrine System',
    priceEnvKey: 'STRIPE_PRICE_BRAND_DOCTRINE',
    items: [BRAND_DOCTRINE_ITEM],
    thanksPath: '/products/brand-doctrine/thanks',
  },
  {
    productSlug: 'threads-growth-system',
    productName: 'The Threads Growth System',
    priceEnvKey: 'STRIPE_PRICE_THREADS_GROWTH_SYSTEM',
    items: [THREADS_ITEM],
    thanksPath: '/products/threads-growth-system/thanks',
  },
  {
    productSlug: 'hook-vault',
    productName: 'The Hook Vault',
    priceEnvKey: 'STRIPE_PRICE_HOOK_VAULT',
    items: [HOOK_VAULT_ITEM],
    thanksPath: '/products/hook-vault/thanks',
  },
  {
    productSlug: 'creator-growth-stack',
    productName: 'The Creator Growth Stack',
    priceEnvKey: 'STRIPE_PRICE_CREATOR_GROWTH_STACK',
    items: [THREADS_ITEM, BRAND_DOCTRINE_ITEM, HOOK_VAULT_ITEM],
    thanksPath: '/products/creator-growth-stack/thanks',
  },
];

/**
 * Picks which deliverable a download request is for.
 *
 * Omitting `?item=` returns the only item of a single-product purchase, which
 * keeps every receipt link issued before bundles existed working unchanged.
 * An unknown id returns null rather than falling back — silently handing over
 * the wrong file is worse than an error page.
 */
export function resolveFulfillmentItem(
  entry: FulfillmentEntry,
  itemId: string | null | undefined,
): FulfillmentItem | null {
  const id = itemId?.trim();
  if (!id) return entry.items.length === 1 ? (entry.items[0] ?? null) : null;
  return entry.items.find(item => item.id === id) ?? null;
}

/** Checkout Session IDs as Stripe issues them; anything else is rejected unread. */
export const SESSION_ID_PATTERN = /^cs_(test|live)_[A-Za-z0-9]+$/;

/**
 * Retrieves a Checkout Session with its line items (the list webhook payloads
 * and redirects omit). Null means "Stripe would not confirm this session" —
 * unknown ID, wrong mode key, or an outage — and callers must fail closed.
 */
export async function retrieveCheckoutSession(sessionId: string): Promise<CheckoutSession | null> {
  const apiKey = await serverEnv('STRIPE_SECRET_KEY');
  if (!apiKey) {
    console.error('[stripe] STRIPE_SECRET_KEY not configured — session lookup skipped');
    return null;
  }

  try {
    const response = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}?expand[]=line_items`,
      { headers: { Authorization: `Bearer ${apiKey}` } },
    );
    if (!response.ok) {
      // 404 is the expected shape for a fabricated ID; anything else is news.
      if (response.status !== 404) {
        console.error('[stripe] session lookup rejected', {
          status: response.status,
          body: await response.text(),
        });
      }
      return null;
    }
    return (await response.json()) as CheckoutSession;
  } catch (error) {
    console.error('[stripe] session lookup failed', error);
    return null;
  }
}

/**
 * Finds which product a paid session bought by matching its line-item price
 * IDs against the env-configured price of each fulfillment entry. Null when
 * the session paid for something this route does not fulfil.
 */
export async function matchFulfillment(session: CheckoutSession): Promise<FulfillmentEntry | null> {
  const paidPriceIds = new Set(
    (session.line_items?.data ?? [])
      .map(item => item.price?.id)
      .filter((id): id is string => typeof id === 'string' && id.length > 0),
  );
  if (paidPriceIds.size === 0) return null;

  for (const entry of FULFILLMENT) {
    const priceId = await serverEnv(entry.priceEnvKey);
    if (priceId && paidPriceIds.has(priceId)) return entry;
  }
  return null;
}

/** Tolerated clock skew between Stripe's signature timestamp and now. */
const SIGNATURE_TOLERANCE_SECONDS = 300;

/**
 * Verifies a `Stripe-Signature` header against the raw request body.
 *
 * Manual on purpose: the scheme is just HMAC-SHA256 over `${timestamp}.${body}`
 * with the endpoint's signing secret, compared against the header's `v1`
 * values. The timestamp bound stops replay of a captured payload.
 */
export async function verifyStripeSignature(
  payload: string,
  header: string | null,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<boolean> {
  if (!header) return false;

  const parts = header.split(',').map(part => part.trim());
  const timestamp = parts.find(part => part.startsWith('t='))?.slice(2);
  const signatures = parts.filter(part => part.startsWith('v1=')).map(part => part.slice(3));
  if (!timestamp || !/^\d+$/.test(timestamp) || signatures.length === 0) return false;

  if (Math.abs(nowSeconds - Number(timestamp)) > SIGNATURE_TOLERANCE_SECONDS) return false;

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const digest = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(`${timestamp}.${payload}`),
  );
  const expected = [...new Uint8Array(digest)]
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('');

  return signatures.some(signature => timingSafeEqual(signature, expected));
}

/** Constant-time string compare — a plain `===` leaks length/prefix timing. */
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

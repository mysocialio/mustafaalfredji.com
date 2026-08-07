import type { APIRoute } from 'astro';

import { serverBinding, serverEnv } from '@/lib/server-env';
import {
  matchFulfillment,
  resolveFulfillmentItem,
  retrieveCheckoutSession,
  SESSION_ID_PATTERN,
} from './stripe';

/**
 * `GET /api/download?session_id=cs_…&item=…` — verified digital product delivery.
 *
 * The session ID is the credential. Every request re-verifies it against
 * Stripe — paid, and paid for a price this route fulfils — then delivers per
 * the item's fulfillment kind: streams the zip from the private R2 bucket,
 * or 302-redirects to a private env-held URL (unlisted GPTs). No public path
 * to the goods ever exists, and updating the R2 object or the env URL updates
 * what every past and future buyer receives.
 *
 * `item` selects one deliverable from a bundle. It is optional for
 * single-product purchases, so receipt links issued before bundles existed
 * keep working untouched.
 *
 * Errors render as small human-readable pages, not JSON: this URL is clicked
 * from a browser and from the fulfillment email, never called by site code.
 */

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const sessionId = url.searchParams.get('session_id')?.trim() ?? '';
  if (!SESSION_ID_PATTERN.test(sessionId)) {
    return errorPage(400, 'That download link is incomplete', [
      'The link is missing its purchase reference. Open the download link from your receipt email, or head back to the page you were sent after checkout.',
    ]);
  }

  const session = await retrieveCheckoutSession(sessionId);
  if (!session) {
    return errorPage(404, 'We couldn’t find that purchase', [
      'The purchase reference in this link didn’t match anything on our end.',
      'Use the download link from your receipt email — and if that is the link you used, reply to the receipt and I’ll sort it personally.',
    ]);
  }

  if (session.payment_status !== 'paid') {
    return errorPage(403, 'This purchase hasn’t completed', [
      'Stripe reports this checkout as not (yet) paid. If you just paid, give it a minute and refresh.',
      'Still stuck? Reply to your receipt email and I’ll sort it personally.',
    ]);
  }

  const entry = await matchFulfillment(session);
  if (!entry) {
    return errorPage(403, 'This link doesn’t match this product', [
      'Your purchase is real, but it was for a different product than this link delivers.',
      'Check your receipt email for the right download link, or reply to it and I’ll send the correct one.',
    ]);
  }

  const item = resolveFulfillmentItem(entry, url.searchParams.get('item'));
  if (!item) {
    return errorPage(404, 'That link doesn’t name a file we recognise', [
      'Your purchase is real, but this link points at an item that is not part of it.',
      'Open the links from your receipt email, or reply to it and I’ll send the right one.',
    ]);
  }

  if (item.delivery.kind === 'redirect') {
    const target = await serverEnv(item.delivery.urlEnvKey);
    if (!target) {
      console.error('[download] access URL not configured — paid access NOT delivered', {
        product: entry.productSlug,
        item: item.id,
        urlEnvKey: item.delivery.urlEnvKey,
      });
      return errorPage(500, 'Your access link isn’t answering right now', [
        'Your purchase is confirmed — this is on our side, not yours.',
        'Try again in a few minutes, or reply to your receipt email and I’ll send your access directly.',
      ]);
    }
    return new Response(null, {
      status: 302,
      // Never cache: the destination is private and can be rotated.
      headers: { Location: target, 'Cache-Control': 'no-store' },
    });
  }

  const bucket = await serverBinding('PRODUCT_FILES');
  const object = bucket ? await bucket.get(item.delivery.r2Key) : null;
  if (!object) {
    // The buyer did everything right; the storage side is misconfigured.
    console.error('[download] product file missing — paid download NOT delivered', {
      product: entry.productSlug,
      item: item.id,
      r2Key: item.delivery.r2Key,
      hasBucket: Boolean(bucket),
    });
    return errorPage(500, 'The file isn’t answering right now', [
      'Your purchase is confirmed — this is on our side, not yours.',
      'Try again in a few minutes, or reply to your receipt email and I’ll send the files directly.',
    ]);
  }

  return new Response(object.body, {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Length': String(object.size),
      'Content-Disposition': `attachment; filename="${item.delivery.filename}"`,
      ETag: object.httpEtag,
      // The bytes behind this URL change when the product updates; never cache.
      'Cache-Control': 'no-store',
    },
  });
};

function errorPage(status: number, heading: string, paragraphs: string[]): Response {
  const body = paragraphs.map(text => `<p>${text}</p>`).join('\n      ');
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>${heading} — Mustafa Alfredji</title>
    <style>
      body { margin: 0; font-family: ui-sans-serif, system-ui, sans-serif; background: #f5f1ea; color: #17191c; }
      main { max-width: 34rem; margin: 0 auto; padding: 6rem 1.5rem; }
      h1 { font-size: 1.5rem; margin: 0 0 1rem; }
      p { font-size: 0.975rem; line-height: 1.65; color: #444; margin: 0 0 0.85rem; }
      a { color: #6b3e38; }
    </style>
  </head>
  <body>
    <main>
      <h1>${heading}</h1>
      ${body}
      <p><a href="/products">Back to the products page</a></p>
    </main>
  </body>
</html>`;
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

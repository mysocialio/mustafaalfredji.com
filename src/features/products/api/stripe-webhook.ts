import type { APIRoute } from 'astro';

import { serverEnv } from '@/lib/server-env';
import {
  matchFulfillment,
  retrieveCheckoutSession,
  verifyStripeSignature,
  type FulfillmentEntry,
} from './stripe';

/**
 * `POST /api/stripe-webhook` — sends the fulfillment email after checkout.
 *
 * There is no database, so the email IS the buyer's license: it carries the
 * permanent download link (the thanks page with their session ID), which keeps
 * working for as long as Stripe can retrieve the session. The redirect after
 * checkout already delivers the file; this email is what survives a closed tab.
 *
 * Durability comes from Stripe's retry schedule, not from us: any failure to
 * deliver returns non-2xx so Stripe tries again. Events that need no action —
 * other types, unpaid async sessions, unknown products — return 200 so they
 * are not retried forever.
 */

export const prerender = false;

type StripeEvent = {
  type: string;
  data?: { object?: { id?: string } };
};

export const POST: APIRoute = async ({ request, url }) => {
  const secret = await serverEnv('STRIPE_WEBHOOK_SECRET');
  if (!secret) {
    console.error('[stripe-webhook] STRIPE_WEBHOOK_SECRET not configured — event NOT processed');
    return new Response('not configured', { status: 500 });
  }

  // The signature covers the raw bytes; read them before any JSON parsing.
  const payload = await request.text();
  const verified = await verifyStripeSignature(payload, request.headers.get('stripe-signature'), secret);
  if (!verified) return new Response('invalid signature', { status: 400 });

  const event = safeParse(payload);
  // `async_payment_succeeded` is the completion event for delayed methods
  // (e.g. bank debits) — same fulfillment, different arrival.
  if (
    !event ||
    (event.type !== 'checkout.session.completed' &&
      event.type !== 'checkout.session.async_payment_succeeded')
  ) {
    return new Response('ignored', { status: 200 });
  }

  const sessionId = event.data?.object?.id;
  if (!sessionId) return new Response('ignored', { status: 200 });

  // The webhook payload omits line items; re-fetch the session with them. A
  // null here may be transient (Stripe outage), so ask for a retry.
  const session = await retrieveCheckoutSession(sessionId);
  if (!session) return new Response('session lookup failed', { status: 500 });

  // A `completed` event with an unpaid session is an async payment still in
  // flight — its own success event arrives later. Nothing to do yet.
  if (session.payment_status !== 'paid') return new Response('not paid yet', { status: 200 });

  const entry = await matchFulfillment(session);
  if (!entry) {
    console.error('[stripe-webhook] paid session matched no fulfillment entry', {
      sessionId: session.id,
    });
    return new Response('no fulfillment for this product', { status: 200 });
  }

  const email = session.customer_details?.email;
  if (!email) {
    console.error('[stripe-webhook] paid session has no customer email', { sessionId: session.id });
    return new Response('no customer email', { status: 200 });
  }

  const delivered = await sendFulfillmentEmail({
    to: email,
    buyerName: session.customer_details?.name ?? null,
    entry,
    accessUrl: `${url.origin}${entry.thanksPath}?session_id=${encodeURIComponent(session.id)}`,
  });
  if (!delivered) return new Response('email delivery failed', { status: 500 });

  return new Response('ok', { status: 200 });
};

type FulfillmentEmail = {
  to: string;
  buyerName: string | null;
  entry: FulfillmentEntry;
  accessUrl: string;
};

async function sendFulfillmentEmail(input: FulfillmentEmail): Promise<boolean> {
  const apiKey = await serverEnv('RESEND_API_KEY');
  const from = await serverEnv('APPLY_FROM_EMAIL');

  if (!apiKey || !from) {
    console.error('[stripe-webhook] email not configured — fulfillment NOT delivered', {
      hasApiKey: Boolean(apiKey),
      hasFrom: Boolean(from),
    });
    return false;
  }

  const firstName = input.buyerName?.trim().split(/\s+/)[0];
  // Zip products get a "download"; redirect products (unlisted GPTs) and any
  // bundle — which mixes both — get the neutral "access".
  const items = input.entry.items;
  const noun = items.length === 1 && items[0]?.delivery.kind === 'r2' ? 'download' : 'access';

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [input.to],
        subject: `Your ${noun} — ${input.entry.productName}`,
        text: renderText(input, firstName),
        html: renderHtml(input, firstName, noun),
      }),
    });
    if (!response.ok) {
      console.error('[stripe-webhook] resend rejected', {
        status: response.status,
        body: await response.text(),
      });
      return false;
    }
    return true;
  } catch (error) {
    console.error('[stripe-webhook] resend request failed', error);
    return false;
  }
}

function renderText(input: FulfillmentEmail, firstName: string | undefined): string {
  // A bundle names what is inside, so the receipt itself proves the buyer got
  // everything they paid for.
  const contents =
    input.entry.items.length > 1
      ? ['', 'Your purchase includes:', ...input.entry.items.map(item => `  · ${item.label}`)]
      : [];

  return [
    firstName ? `${firstName} —` : 'Hey —',
    '',
    `Thank you for getting ${input.entry.productName}.`,
    ...contents,
    '',
    'This is your permanent access link. It never expires, and when the system',
    'is updated, the same link serves the newest version:',
    '',
    input.accessUrl,
    '',
    'Keep this email. Lose the link, and replying to this email gets it back.',
    '',
    '— Mustafa',
  ].join('\n');
}

function renderHtml(input: FulfillmentEmail, firstName: string | undefined, noun: string): string {
  return `<div style="font-family:ui-sans-serif,system-ui,sans-serif;max-width:580px;color:#17191c">
  <p style="margin:0 0 16px;font-size:15px">${escapeHtml(firstName ? `${firstName} —` : 'Hey —')}</p>
  <p style="margin:0 0 16px;font-size:15px;line-height:1.65">Thank you for getting <strong>${escapeHtml(input.entry.productName)}</strong>.</p>
  ${
    input.entry.items.length > 1
      ? `<ul style="margin:0 0 16px;padding-left:20px;font-size:15px;line-height:1.7;color:#444">${input.entry.items
          .map(item => `<li>${escapeHtml(item.label)}</li>`)
          .join('')}</ul>`
      : ''
  }
  <p style="margin:0 0 20px;font-size:15px;line-height:1.65">This is your permanent access link. It never expires, and when the system is updated, the same link serves the newest version.</p>
  <p style="margin:0 0 24px"><a href="${escapeHtml(input.accessUrl)}" style="display:inline-block;padding:12px 22px;background:#17191c;color:#f5f1ea;text-decoration:none;border-radius:8px;font-size:15px">Open your ${escapeHtml(noun)}</a></p>
  <p style="margin:0 0 6px;font-size:13px;color:#6b6b6b;line-height:1.6">Keep this email — it is your proof of purchase and your way back in. Lose the link, and replying to this email gets it back.</p>
  <p style="margin:16px 0 0;font-size:14px">— Mustafa</p>
</div>`;
}

function safeParse(payload: string): StripeEvent | null {
  try {
    return JSON.parse(payload) as StripeEvent;
  } catch {
    return null;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

import type { APIRoute } from 'astro';

import { AD_CONSENT_COOKIE } from '@/lib/analytics/advertising-consent';
import { deriveFbc, sendMetaConversion } from '@/lib/analytics/meta-capi';
import { META_EVENTS } from '@/lib/analytics/events';
import { serverEnv } from '@/lib/server-env';
import { INTENTS, STAGES, type IntentId, type StageId } from '../lib/content';

/**
 * `POST /api/apply` — the only server-rendered route on the site.
 *
 * It does two things, in this order and for this reason:
 *
 *   1. Emails the application to Mustafa and waits for it. There is no
 *      database, so the email *is* the lead record. If it fails the visitor is
 *      told and can retry — accepting a form and silently dropping it is the
 *      one outcome worth erroring over.
 *   2. Reports the Meta `Lead` conversion. Best-effort: an ads outage must
 *      never cost an enquiry, so its failure is logged and swallowed.
 *
 * The `event_id` returned to the browser is the deduplication key — the client
 * fires the pixel with the same value so Meta counts one Lead, not two.
 */

export const prerender = false;

const INTENT_IDS = new Set<string>(INTENTS.map(intent => intent.id));
const STAGE_IDS = new Set<string>(STAGES.map(stage => stage.id));

const LIMITS = { name: 120, email: 320, link: 500, message: 5000, referrer: 500 } as const;

type ApplyInput = {
  intent: IntentId;
  stage: StageId;
  name: string;
  email: string;
  message: string;
  link?: string;
  /** The `?intent=` slug the visitor arrived with, kept verbatim for the email. */
  intentSlug?: string;
  pageUrl?: string;
  referrer?: string;
};

export const POST: APIRoute = async ({ request, url }) => {
  const raw = (await request.json().catch(() => null)) as Partial<ApplyInput> | null;
  if (!raw) return json({ ok: false, error: 'invalid_request' }, 400);

  const parsed = validate(raw);
  if ('error' in parsed) return json({ ok: false, error: parsed.error }, 400);
  const application = parsed.value;

  const intentLabel = INTENTS.find(i => i.id === application.intent)?.label ?? application.intent;
  const stageLabel = STAGES.find(s => s.id === application.stage)?.label ?? application.stage;

  const delivered = await sendApplicationEmail({ ...application, intentLabel, stageLabel });
  if (!delivered) return json({ ok: false, error: 'delivery_failed' }, 502);

  const eventId = crypto.randomUUID();

  // Consent is stored client-side in a readable cookie by `advertising-consent`,
  // which is exactly why the server can honour it here without its own endpoint.
  const cookies = parseCookies(request.headers.get('cookie'));
  if (cookies[AD_CONSENT_COOKIE] === 'allow') {
    const [firstName, ...restName] = application.name.split(/\s+/);
    const fbclid = safeUrl(application.pageUrl)?.searchParams.get('fbclid');

    await sendMetaConversion({
      eventName: META_EVENTS.LEAD,
      eventId,
      sourceUrl: application.pageUrl || new URL('/apply', url.origin).toString(),
      matching: {
        email: application.email,
        firstName,
        lastName: restName.join(' ') || null,
        fbp: cookies._fbp ?? null,
        fbc: cookies._fbc ?? deriveFbc(fbclid),
        clientIp:
          request.headers.get('cf-connecting-ip') ??
          request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
          null,
        userAgent: request.headers.get('user-agent'),
      },
      // Category only. Never the message, the name, or the link.
      customData: {
        content_category: application.intent,
        lead_stage: application.stage,
      },
    });
  }

  return json({ ok: true, eventId });
};

function validate(raw: Partial<ApplyInput>): { value: ApplyInput } | { error: string } {
  const name = str(raw.name);
  if (!name || name.length > LIMITS.name) return { error: 'invalid_name' };

  const email = str(raw.email).toLowerCase();
  if (!email || email.length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'invalid_email' };
  }

  const message = str(raw.message);

  if (typeof raw.intent !== 'string' || !INTENT_IDS.has(raw.intent)) return { error: 'invalid_intent' };
  if (typeof raw.stage !== 'string' || !STAGE_IDS.has(raw.stage)) return { error: 'invalid_stage' };

  return {
    value: {
      name,
      email,
      message: message.slice(0, LIMITS.message),
      intent: raw.intent as IntentId,
      stage: raw.stage as StageId,
      link: str(raw.link).slice(0, LIMITS.link) || undefined,
      intentSlug: str(raw.intentSlug).slice(0, 64) || undefined,
      pageUrl: /^https?:\/\//.test(str(raw.pageUrl)) ? str(raw.pageUrl) : undefined,
      referrer: str(raw.referrer).slice(0, LIMITS.referrer) || undefined,
    },
  };
}

type EmailInput = ApplyInput & { intentLabel: string; stageLabel: string };

async function sendApplicationEmail(input: EmailInput): Promise<boolean> {
  const apiKey = await serverEnv('RESEND_API_KEY');
  const to = (await serverEnv('APPLY_TO_EMAIL')) || 'mustafa@mysocial.io';
  const from = await serverEnv('APPLY_FROM_EMAIL');

  if (!apiKey || !from) {
    console.error('[apply] email not configured — application NOT delivered', {
      hasApiKey: Boolean(apiKey),
      hasFrom: Boolean(from),
    });
    return false;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        // Hitting reply in the mail client goes straight to the applicant.
        reply_to: input.email,
        subject: `${input.intentLabel} — ${input.name} (${input.stageLabel})`,
        text: renderText(input),
        html: renderHtml(input),
      }),
    });
    if (!response.ok) {
      console.error('[apply] resend rejected', { status: response.status, body: await response.text() });
      return false;
    }
    return true;
  } catch (error) {
    console.error('[apply] resend request failed', error);
    return false;
  }
}

function renderText(input: EmailInput): string {
  return [
    `${input.name} <${input.email}>`,
    '',
    `Wants:   ${input.intentLabel}`,
    `Stage:   ${input.stageLabel}`,
    input.link ? `Link:    ${input.link}` : null,
    input.pageUrl ? `From:    ${input.pageUrl}` : null,
    input.intentSlug ? `Intent:  ?intent=${input.intentSlug}` : null,
    input.referrer ? `Referrer: ${input.referrer}` : null,
    input.message ? '' : null,
    input.message ? 'Note:' : null,
    input.message || null,
  ]
    .filter(line => line !== null)
    .join('\n');
}

function renderHtml(input: EmailInput): string {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:4px 16px 4px 0;color:#6b6b6b;font-size:13px;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:4px 0;font-size:14px;color:#17191c">${escapeHtml(value)}</td></tr>`;

  return `<div style="font-family:ui-sans-serif,system-ui,sans-serif;max-width:580px">
  <p style="margin:0 0 4px;font-size:18px;color:#17191c"><strong>${escapeHtml(input.name)}</strong></p>
  <p style="margin:0 0 20px"><a href="mailto:${escapeHtml(input.email)}" style="font-size:14px;color:#4a5d7e">${escapeHtml(input.email)}</a></p>
  <table style="border-collapse:collapse;margin-bottom:20px">
    ${row('Wants', input.intentLabel)}
    ${row('Stage', input.stageLabel)}
    ${input.link ? row('Link', input.link) : ''}
    ${input.pageUrl ? row('From', input.pageUrl) : ''}
    ${input.referrer ? row('Referrer', input.referrer) : ''}
  </table>
  ${input.message ? `<div style="padding:14px 16px;background:#f6f4f0;border-radius:10px;font-size:14px;line-height:1.65;color:#17191c;white-space:pre-wrap">${escapeHtml(input.message)}</div>` : ''}
</div>`;
}

function parseCookies(header: string | null): Record<string, string> {
  if (!header) return {};
  return Object.fromEntries(
    header.split(';').map(part => {
      const index = part.indexOf('=');
      return index === -1
        ? [part.trim(), '']
        : [part.slice(0, index).trim(), decodeURIComponent(part.slice(index + 1).trim())];
    }),
  );
}

function safeUrl(value: string | undefined): URL | null {
  if (!value) return null;
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

function str(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function json(body: object, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

/**
 * /session/thanks — where Stripe lands someone after they buy the Private
 * Strategy Session.
 *
 * They have already paid, so nothing here asks them to qualify again. It
 * confirms the purchase, states exactly what happens next, and collects the
 * context that makes the session worth $500 instead of a discovery call.
 */
import { STAGES } from '@/features/funnel/lib/content';

export const PAGE = {
  title: 'Your strategy session',
  description: 'Your Private Strategy Session is booked. Tell me what to prepare.',
} as const;

export const THANKS = {
  kicker: 'Payment confirmed',
  heading: 'Your session is booked.',
  lede: 'I’ll email you within two business days with times. Before then, tell me what you want to solve — I review it and come to the call already up to speed.',
  /** Matches the Stripe product so the receipt and the page agree. */
  purchase: { slug: 'strategy-session', value: 500, currency: 'USD' },
} as const;

export const INTAKE = {
  heading: 'What should I prepare?',
  fields: {
    name: { label: 'Your name', placeholder: 'Mustafa Alfredji', maxLength: 120 },
    email: {
      label: 'Email',
      hint: 'Use the same address you paid with so I can match your booking.',
      placeholder: 'you@company.com',
      maxLength: 320,
    },
    link: {
      label: 'A link',
      hint: 'Your profile, site or product — whatever gives me the most context.',
      placeholder: 'https://',
      maxLength: 500,
    },
    message: {
      label: 'The one problem you want solved',
      hint: 'Be specific. The sharper the problem, the more we get through in sixty minutes.',
      maxLength: 5000,
    },
    stage: { label: 'Where are you right now?' },
  },
  stages: STAGES,
  submit: {
    idle: 'Send this to Mustafa',
    sending: 'Sending…',
  },
  success: {
    heading: 'Got it.',
    body: 'I’ll read this before we speak. Watch your inbox for times.',
  },
  error: 'That didn’t send. Try again, or reply to your Stripe receipt and I’ll pick it up personally.',
} as const;

/** Shown when someone opens the page without coming through checkout. */
export const NO_SESSION = {
  heading: 'This page opens after checkout.',
  body: 'If you have already paid, open the link in your Stripe receipt. If something went wrong, reply to that receipt and I’ll sort it personally.',
  cta: { label: 'See the session', href: '/start#session' },
} as const;

/**
 * /rebuild — the personal transformation journey.
 *
 * The page leads with the life the visitor wants, then earns that promise by
 * showing the inner system required to hold it: identity, standards,
 * self-command, life structure and body. Offers only appear after the visitor
 * can recognise both their problem and their best starting altitude.
 */

export const LINKS = {
  start: '#start',
  privateWork: '/apply?intent=rebuild',
  standardsReset: 'https://elitestandard.ai/standards-reset',
  eliteStandard: 'https://elitestandard.ai',
  eliteBody: '/elite-body',
} as const;

export const PAGE = {
  title: 'Rebuild Yourself',
  description:
    'Rebuild your identity, standards, self-command, life structure and body, heal the patterns that pull you backward, and create more money, peace, time and freedom.',
} as const;

export const HERO = {
  eyebrow: 'Clarity · Healing · Standards · Growth',
  heading: 'Rebuild Yourself. Build a Life That Can Hold More.',
  lede:
    'Heal the patterns that keep pulling you backward. Rebuild your identity, standards, self-command, structure and body — so you can feel better, grow bigger and enjoy the present without losing momentum.',
  cta: { label: 'Join the Elite Standard Waitlist', href: LINKS.eliteStandard, external: true },
  secondaryCta: { label: 'See All Starting Points', href: LINKS.start },
  microcopy: 'New product · Early-access waitlist now open.',
} as const;

export const RESULT_STRIP = [
  {
    value: 'More money',
    label: 'From better decisions and consistent execution',
  },
  {
    value: 'More peace',
    label: 'From healing and standards you stop negotiating',
  },
  {
    value: 'More time',
    label: 'From fewer resets and less chaos',
  },
  {
    value: 'More freedom',
    label: 'From self-command under pressure',
  },
] as const;

export const RECOGNITION = {
  kicker: 'Who this is for',
  heading: 'You Can Be Highly Capable and Still Need to Rebuild.',
  lede:
    'This is not for people with no ambition. It is for people who are intelligent, self-aware, often fit or successful — and tired of watching part of their life lag behind what they know they can become.',
  items: [
    {
      label: 'After hardship',
      heading: 'The old life stopped fitting.',
      text: 'Loss, pressure, burnout or a major change exposed what your previous identity could no longer carry.',
      graphic: 'break',
    },
    {
      label: 'Behind the success',
      heading: 'You look strong. You do not feel settled.',
      text: 'Other people see discipline or achievement. You see the standards, boundaries and peace that still disappear under pressure.',
      graphic: 'split',
    },
    {
      label: 'Uneven discipline',
      heading: 'One part of you is elite. The rest keeps restarting.',
      text: 'You can perform at work or in the gym, but consistency has not become one operating system across your whole life.',
      graphic: 'levels',
    },
    {
      label: 'Old patterns',
      heading: 'You understand the pattern. You still live inside it.',
      text: 'Awareness helped you name the loop. It did not yet build the identity and structure that finally ends it.',
      graphic: 'loop',
    },
  ],
  verdict:
    'Your next level does not need a more impressive version of you. It needs a version you can rely on.',
} as const;

export const HEALING = {
  kicker: 'When the past still feels present',
  heading: 'Sometimes the Pain Ends. But the Story Stays.',
  lede:
    'Someone hurt you. Someone rejected you. Something fell apart. And somewhere inside, you made it mean something about you.',
  distinction: 'What happened to you is not who you are.',
  oldStory: {
    label: 'How the story follows you',
    steps: [
      { label: 'What happened', text: 'Someone hurt you.' },
      { label: 'What you believed', text: 'I am not enough.' },
      { label: 'What happens next', text: 'You choose from that fear.' },
    ],
  },
  recovery: {
    label: 'How you stop carrying it',
    steps: [
      { label: 'Tell the truth', text: 'That hurt me.' },
      { label: 'Stop blaming yourself', text: 'It was not proof of my worth.' },
      { label: 'Choose again', text: 'I do not have to repeat it.' },
    ],
  },
  close:
    'You do not need to spend the rest of your life proving an old story right.',
  scope:
    'Where trauma, abuse or personal safety is involved, qualified clinical support matters. This work focuses on the identity, decisions, standards and life structure around recovery; it is not a replacement for therapy.',
} as const;

export const PILLARS = {
  kicker: 'The rebuild system',
  heading: 'Rebuild the Person Who Has to Hold the Result.',
  lede:
    'Healing explains what keeps pulling you backward. These five connected areas build the person who can carry money, status, peace, health, love and freedom forward.',
  items: [
    {
      title: 'Identity',
      action: 'Decide',
      text: 'Define who you are now, what you are building and which former version of you no longer gets a vote.',
      result: 'Cleaner decisions',
      graphic: 'identity',
    },
    {
      title: 'Standards',
      action: 'Define',
      text: 'Turn what matters into clear rules for your work, relationships, environment, money and body.',
      result: 'Stronger boundaries',
      graphic: 'standards',
    },
    {
      title: 'Self-command',
      action: 'Execute',
      text: 'Act from values when your mood changes, pressure rises or the old escape route appears.',
      result: 'Consistent execution',
      graphic: 'command',
    },
    {
      title: 'Life structure',
      action: 'Sustain',
      text: 'Build days, routines, relationships and surroundings that make the right life easier to maintain.',
      result: 'More peace and time',
      graphic: 'structure',
    },
    {
      title: 'Body',
      action: 'Embody',
      text: 'Develop the energy, discipline and physical presence that make your internal standard visible.',
      result: 'Visible self-respect',
      graphic: 'body',
    },
  ],
  close: 'The five areas reinforce one another. That is why the change can finally hold.',
} as const;

export const OUTCOMES = {
  kicker: 'What the rebuild is for',
  heading: 'The Inner Work Should Change the Outer Life.',
  lede:
    'Healing clears the weight. Standards and structure turn that space into a bigger life. The point is not endless inner work; it is what becomes possible outside it.',
  items: [
    {
      title: 'Get clarity',
      text: 'See the difference between what happened, the story you built around it and what is actually true now.',
      graphic: 'clarity',
    },
    {
      title: 'Feel better',
      text: 'Reduce the shame, inner conflict and self-punishment that make yesterday feel present.',
      graphic: 'relief',
    },
    {
      title: 'Grow bigger',
      text: 'Use energy once spent surviving to earn more, lead more, create more and hold a higher level of success.',
      graphic: 'growth',
    },
    {
      title: 'Enjoy the present',
      text: 'Stop postponing life until you feel completely fixed. Notice the people, body, freedom and moments already here.',
      graphic: 'presence',
    },
  ],
  note:
    'The aim is not perfect closure. It is enough clarity, safety and self-command that the wound no longer gets the final vote.',
} as const;

export const START = {
  kicker: 'Choose how to begin',
  heading: 'Pick Your Starting Point.',
  lede:
    'Build daily standards with Elite Standard, or work with Mustafa to rebuild the patterns that keep pulling you backwards.',
  items: [
    {
      type: 'standard',
      available: true as boolean,
      badge: 'Waitlist open',
      eyebrow: 'New · Personal operating system',
      title: 'Elite Standard',
      description:
        'Turn self-awareness into daily action with an app that remembers your goals, patterns, standards and next moves.',
      bestFor: 'You want structure and self-command that stay with you every day.',
      cta: 'Join the Waitlist',
      href: LINKS.eliteStandard,
      external: true,
    },
    {
      type: 'reset',
      available: false as boolean,
      badge: 'Best first step',
      eyebrow: 'Focused reset',
      title: 'The Standards Reset',
      description:
        'Stop restarting every time life becomes difficult. Define the standard, lock in the behaviour and rebuild proof that you follow through.',
      bestFor: 'You know the one pattern or habit that needs to change first.',
      cta: 'Reset My Standards',
      href: LINKS.standardsReset,
      external: true,
    },
    {
      type: 'body',
      available: false as boolean,
      badge: undefined,
      eyebrow: 'Physical standard',
      title: 'Elite Body Protocol',
      description:
        'Use the training, progression and nutrition system refined across twelve years to build a body that reflects your standards.',
      bestFor: 'Your body is the clearest place to rebuild discipline and momentum.',
      cta: 'See the Body Protocol',
      href: LINKS.eliteBody,
      external: false,
    },
    {
      type: 'private',
      available: true as boolean,
      badge: 'Highest support',
      eyebrow: 'Direct support',
      title: 'The Rebuild Programme',
      description:
        'Work through identity, self-trust, shame stories, standards, routines and momentum as one connected personal operating system.',
      bestFor: 'The pattern crosses several parts of life and requires direct eyes on it.',
      cta: 'Apply for Private Work',
      href: LINKS.privateWork,
      external: false,
    },
  ],
} as const;

export const FIT = {
  kicker: 'Before you choose',
  heading: 'A Clear Answer to the Questions That Usually Slow People Down.',
  items: [
    {
      question: 'Where should I start?',
      answer:
        'Choose Elite Standard when you want daily structure that stays with you. Choose the Rebuild Programme when the pattern crosses several areas of life and you want direct support.',
    },
    {
      question: 'Do I need to be at rock bottom?',
      answer:
        'No. This is built for capable people who want to correct the gap before it becomes a collapse — or rebuild properly after pressure, loss or change exposed it.',
    },
    {
      question: 'Is this therapy?',
      answer:
        'No. The work focuses on identity, decisions, standards, self-command and life structure. Trauma, abuse, safety concerns and clinical conditions belong with qualified professional support.',
    },
    {
      question: 'What happens when I apply?',
      answer:
        'You share what needs attention in under 30 seconds. Mustafa reviews it personally and replies honestly with the right next step — including when private work is not the best fit.',
    },
  ],
} as const;

export const CLOSE = {
  kicker: 'Build from a stronger base',
  heading: 'Build the Person Your Next Life Requires.',
  body:
    'Get clear about what happened. Decide who you are now. Build a life bigger than the wound — and become present enough to enjoy it.',
  cta: { label: 'Find My Starting Point', href: LINKS.start },
  secondaryCta: { label: 'Apply for Private Work', href: LINKS.privateWork },
} as const;

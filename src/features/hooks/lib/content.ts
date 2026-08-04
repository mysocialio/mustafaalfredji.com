/**
 * /hooks — The Hook Framework.
 *
 * The free, canonical home of the hook → tension → payoff structure: ten
 * proven hook patterns, organised by the reaction they earn — the same
 * taxonomy the paid Hook Vault uses, so the upgrade path is a deepening,
 * not a pivot.
 *
 * Every pattern and stat here is sourced. Hard data is labelled by its
 * source (platform research, peer-reviewed study); practitioner systems are
 * named as testimony. Nothing on this page is an invented number.
 */

import { LINKS } from '@/features/products/shared/links';

/** The reaction a hook earns — the Vault's organising taxonomy. */
export type Reaction = 'curiosity' | 'tension' | 'recognition' | 'proof';

export const REACTIONS: Record<Reaction, { label: string; earns: string }> = {
  curiosity: { label: 'Curiosity', earns: 'They need to know what happens.' },
  tension: { label: 'Tension', earns: 'They stay to see it resolved.' },
  recognition: { label: 'Recognition', earns: 'They feel personally named.' },
  proof: { label: 'Proof', earns: 'They believe you can deliver.' },
};

export type HookPattern = {
  /** Stable id, used for keys and anchors. */
  id: string;
  /** Two-digit display index. */
  index: string;
  name: string;
  reaction: Reaction;
  /** Fill-in-the-blank form. This is the copyable unit. */
  template: string;
  /** The psychological mechanism, one sentence. */
  mechanism: string;
  /** Real, named examples. */
  example: string;
  /** Evidence, with the source named in the sentence. */
  evidence: string;
  /**
   * The template, worked: three ready-to-steal lines, one from each of the
   * site's lanes — brand, body, business — so every reader sees their own
   * niche in the pattern. Each is copyable and doubles as a few-shot example
   * in the AI export.
   */
  worked: readonly string[];
};

export const HOOK_PATTERNS: readonly HookPattern[] = [
  {
    id: 'open-loop',
    index: '01',
    name: 'The Open Loop',
    reaction: 'curiosity',
    template: 'The real reason [surprising outcome] happened is not what you think.',
    mechanism:
      'An information gap. Once attention lands on the space between what you know and what you want to know, the brain treats closing it as a need, not a preference.',
    example:
      'Nearly every MrBeast cold open: state an extraordinary premise, withhold the outcome. "I Spent 50 Hours in Solitary Confinement" opens on the premise and pays off fifty minutes later.',
    evidence:
      'The mechanism is George Loewenstein’s information-gap theory, the most-cited account of curiosity in psychology. Open goals pull attention until they close — that part of the Zeigarnik effect replicates well.',
    worked: [
      'The real reason your reels die at 200 views has nothing to do with the algorithm.',
      'I gained more followers the month I posted less. Here’s what actually happened.',
      'The tool that saved my business is the one I almost cancelled.',
    ],
  },
  {
    id: 'callout',
    index: '02',
    name: 'The Callout',
    reaction: 'recognition',
    template: 'If you [specific situation], stop scrolling.',
    mechanism:
      'Self-relevance. The brain prioritises anything that names it — the cocktail-party effect. It also filters: the people who stay are the ones the content is actually for, so retention rises among them.',
    example:
      'The standard Hormozi short-form opener — "If you make under a million a year, listen up." The genre default across creator finance and fitness.',
    evidence:
      'TikTok’s own creative guidance: declare who and what the content is for inside the first three seconds. Multi-trigger analyses find relevance plus curiosity beats either alone.',
    worked: [
      'If you post every day and still get 200 views, this one is for you.',
      'If you’ve restarted the gym three times this year, watch this.',
      'If you’re building a brand next to a 9 to 5, stop scrolling.',
    ],
  },
  {
    id: 'contrarian',
    index: '03',
    name: 'The Contrarian Claim',
    reaction: 'tension',
    template: '[Respected thing] is quietly ruining your [outcome].',
    mechanism:
      'Cognitive dissonance. A claim that breaks the viewer’s model of the world demands resolution — they stay to argue with you or to verify you.',
    example:
      'Hormozi’s openers are built on numbers, contrarian reframes and identity statements — never soft questions. He wrote an entire book on hooks alone.',
    evidence:
      'Contrarian claims are negative-valence headlines, and negativity is measured: in 105,000 Upworthy headline tests, each negative word lifted click-through by 2.3 percent.',
    worked: [
      'Posting daily is quietly killing your account.',
      'Your morning routine is why you’re tired.',
      'Hiring more people made my company slower. AI made it fast.',
    ],
  },
  {
    id: 'doing-it-wrong',
    index: '04',
    name: 'The Correction',
    reaction: 'recognition',
    template: 'Stop doing [common habit]. Do [better move] instead.',
    mechanism:
      'Recognition with stakes. The viewer self-checks — "do I do that?" — and loss aversion makes a possible ongoing mistake feel urgent to resolve.',
    example:
      'The entire "you’ve been cooking rice wrong" genre — one of the most replicated formats on TikTok.',
    evidence:
      'The strongest number in this framework: Nature Human Behaviour, 2023 — 370 million impressions of randomised headline tests. Negative words raised clicks; positive words lowered them.',
    worked: [
      'Stop writing captions first. Write the first line last.',
      'Stop bulking. Eat at maintenance and lift heavier.',
      'Stop asking AI for ideas. Feed it your last ten posts and ask what worked.',
    ],
  },
  {
    id: 'expert-confession',
    index: '05',
    name: 'The Expert Confession',
    reaction: 'proof',
    template: 'As a [profession], here are [number] things I would never do.',
    mechanism:
      'Authority plus insider information. Credentials earn the claim; the confession frame implies knowledge the industry keeps to itself.',
    example:
      'Doctor Mike’s "Things I’ll Never Do As A Doctor"; Dr. Nicole Van Groningen’s version passed 1.4 million views. The format replicates across nurses, dietitians and financial advisors.',
    evidence:
      'No platform study isolates this frame — its evidence is replication. The same format keeps winning in unrelated niches, which is the strongest signal fieldwork gives you.',
    worked: [
      'I run a platform for 50,000 creators. Here are three things I’d never post.',
      'Twelve years of training. Five exercises I will never do again.',
      'I build AI systems for companies. Three tools I would never pay for.',
    ],
  },
  {
    id: 'result-first',
    index: '06',
    name: 'The Result First',
    reaction: 'proof',
    template: 'This took me [timeframe]: [show the result]. Here is exactly how.',
    mechanism:
      'Front-loaded proof inverts the curiosity gap — the outcome is no longer in question, so the question becomes how, and only your content holds the answer.',
    example:
      'The opening shot of every viral renovation, cooking and body-transformation reel. The MrBeast memo calls it front-loading: the premise lands in full inside minute one.',
    evidence:
      'Meta’s research is blunt about why: 47 percent of a video’s value is delivered in the first three seconds, 74 percent inside ten.',
    worked: [
      'This video did four million views. Here is the exact script structure.',
      'Twelve years at eight percent body fat. This is the whole routine.',
      'This one automation answers half my email. Here is how it works.',
    ],
  },
  {
    id: 'numbered-promise',
    index: '07',
    name: 'The Numbered Promise',
    reaction: 'curiosity',
    template: '[Odd number] [things] that [specific outcome] — number [n] changed how I work.',
    mechanism:
      'Specificity plus a completion loop. A number promises finite, scannable value — and once the count starts, the viewer stays to finish it.',
    example:
      'Every "7 things I’d never do" video; Ali Abdaal’s numbered productivity formats.',
    evidence:
      'Conductor’s headline research found numbered headlines the top-resonating type — the winners were the ones most explicit about what the reader would get.',
    worked: [
      'Seven hooks carried my last 24 million views. Number four feels unfair.',
      'Three gym rules I have kept for twelve years. Nobody follows the second.',
      'Five prompts that replaced my content calendar. The third writes hooks.',
    ],
  },
  {
    id: 'cold-open',
    index: '08',
    name: 'The Story Cold-Open',
    reaction: 'tension',
    template: 'So [dramatic thing] just happened — let me explain.',
    mechanism:
      'Narrative transportation. Dropped into a story mid-conflict, the viewer inherits an open loop only the ending can close.',
    example:
      'The TikTok storytime genre. MrBeast compresses a survival video’s first days into seconds so the viewer is emotionally invested before they can leave.',
    evidence:
      'The MrBeast memo names the arc outright: hook them, move them into a story they’re invested in, no dull moments, satisfying payoff.',
    worked: [
      'So a brand just offered five figures for one video. Let me explain.',
      'I almost quit training the year it finally worked. Here is what changed.',
      'I just watched an AI do my Monday in eleven minutes. Let me show you.',
    ],
  },
  {
    id: 'stakes',
    index: '09',
    name: 'The Stakes',
    reaction: 'tension',
    template: 'I have [time limit] to [goal], or [real consequence].',
    mechanism:
      'Loss aversion plus suspense. An explicit wager makes the outcome uncertain and consequential — leaving means never learning what it cost.',
    example:
      '"Last To Leave Circle Wins $500,000." The stakes hook is the load-bearing structure of the entire challenge-video economy.',
    evidence:
      'Practitioner-grade: it is the core MrBeast formula per his leaked production memo, and his catalogue is the field evidence.',
    worked: [
      'Thirty days to hit ten thousand followers, or I delete the account.',
      'One month of training my way. If nothing changes, I go back to my coach.',
      'I gave the AI one week of my job. Whatever it ships, I publish.',
    ],
  },
  {
    id: 'pattern-interrupt',
    index: '10',
    name: 'The Pattern Interrupt',
    reaction: 'curiosity',
    template: 'Start mid-action, mid-sentence, or somewhere that makes no sense yet.',
    mechanism:
      'The orienting response. Abrupt sensory change triggers involuntary attention — it breaks the scroll-trance before a single word is processed. This is the visual layer that multiplies the other nine.',
    example:
      'Talking mid-sentence in frame one. The unexpected prop, the wrong location, the sudden silence. MrBeast’s constant camera and sound shifts.',
    evidence:
      'TikTok for Business: 63 percent of the highest click-through videos hook inside three seconds — and the first thing processed is never the words.',
    worked: [
      'Open mid-sentence: “…and that is the third reason your hooks fail.”',
      'Open on the result: the physique, the analytics screen, the finished thing.',
      'Break the frame: silence, a wrong location, a prop that does not belong — then the first line.',
    ],
  },
] as const;

/** The three-move structure the whole page argues for. */
export const FRAMEWORK = {
  kicker: 'The Hook Framework',
  title: 'Hook. Tension. Payoff.',
  lede:
    'Every piece of content that travels does three things: it catches attention it did not have, holds attention it has not yet earned, and pays attention back so it compounds. This page is the full framework — ten proven hook patterns, the psychology behind them, and a version you can hand straight to your AI.',
  moves: [
    {
      name: 'Hook',
      role: 'Catch',
      text: 'The first line or the first three seconds. Its only job is to earn the next three. Meta’s research puts 47 percent of a video’s total value inside those first moments — the hook is not an intro, it is the argument for staying.',
    },
    {
      name: 'Tension',
      role: 'Hold',
      text: 'The open question the hook created, kept deliberately unresolved. Lists that are mid-count, stories that are mid-conflict, claims not yet proven. Attention holds while a loop is open — that is measured psychology, not folklore.',
    },
    {
      name: 'Payoff',
      role: 'Pay',
      text: 'The debt comes due. The loop closes, the promise lands, and the viewer got more than the hook asked of them. Payoff is what converts a view into a follow — and it is the difference between a hook and clickbait.',
    },
  ],
} as const;

/** The stats strip. Digits render in the brand serif; units stay in meta type. */
export const STATS = [
  {
    value: '47',
    unit: '%',
    text: 'of a video’s value is delivered in the first 3 seconds',
    source: 'Meta research',
  },
  {
    value: '63',
    unit: '%',
    text: 'of the highest click-through TikToks hook inside 3 seconds',
    source: 'TikTok for Business',
  },
  {
    value: '2.3',
    unit: '%',
    text: 'more clicks for every negative word in a headline, across 370M impressions',
    source: 'Nature Human Behaviour, 2023',
  },
] as const;

export const FAQ = [
  {
    question: 'What is the hook, tension, payoff framework?',
    answer:
      'A three-move structure for content: the hook catches attention in the first line or first three seconds, tension holds it by keeping a question deliberately open, and the payoff closes the loop with more value than the hook promised. The same arc appears in Alex Hormozi’s hook-retain-reward and in the MrBeast production memo.',
  },
  {
    question: 'How long should a hook be?',
    answer:
      'One line or under three seconds. Platform research is consistent: Meta measures 47 percent of a video’s value in the first three seconds, and TikTok reports 63 percent of high click-through videos hook within three. In text, that means your first line — roughly twelve words — does the whole job.',
  },
  {
    question: 'Do hooks work for text posts too?',
    answer:
      'Yes — the strongest evidence in this framework is from text. The Nature Human Behaviour study behind the negativity numbers tested 105,000 written headlines. On X, LinkedIn or Threads, the first line is the hook, and the same ten patterns apply unchanged.',
  },
  {
    question: 'What is the difference between a hook and clickbait?',
    answer:
      'The payoff. Both open a loop; clickbait borrows attention it cannot repay, and the audience remembers the debt. A hook inside this framework is only allowed to promise what the content actually delivers — which is why payoff is a required move, not an optional one.',
  },
  {
    question: 'Which hook pattern should I start with?',
    answer:
      'Start from the reaction your post needs, not from the library. If your audience must feel named, use the Callout. If your result is visible, lead with Result First. If you are correcting a common mistake, the Correction carries the strongest measured lift. Then pair it with a visual pattern interrupt — the combination beats either alone.',
  },
] as const;

/** Sources, in citation order. Rendered as the page’s receipts. */
export const SOURCES = [
  {
    label: 'Loewenstein, The Psychology of Curiosity, Psychological Bulletin 116 (1994)',
    href: 'https://www.cmu.edu/dietrich/sds/docs/loewenstein/PsychofCuriosity.pdf',
  },
  {
    label: 'Negativity drives online news consumption, Nature Human Behaviour (2023)',
    href: 'https://www.nature.com/articles/s41562-023-01538-4',
  },
  {
    label: 'TikTok for Business, creative best practices',
    href: 'https://ads.tiktok.com/help/article/creative-best-practices',
  },
  {
    label: 'Meta, value delivery in short-form video',
    href: 'https://www.facebook.com/business/news/insights/capturing-attention-feed-video-creative',
  },
  {
    label: 'The MrBeast production memo (primary practitioner document)',
    href: 'https://www.alexanderjarvis.com/memo-how-to-succeed-in-mrbeast-production/',
  },
] as const;

export const CTA = {
  kicker: 'Go deeper',
  title: 'This page is the framework. The Vault is the library.',
  text:
    'The ten patterns here generate hooks. The Hook Vault is the working collection — opening lines organised by the reaction they earn, the recurring structures behind them, and the system for matching hook to idea to platform.',
  primary: { label: 'Explore the Hook Vault', href: LINKS.hookVault },
  secondary: {
    label: 'The Short-Form System',
    href: LINKS.shortFormSystem,
    note: 'for the full hook → tension → payoff production workflow on video',
  },
} as const;

export const PAGE = {
  title: 'The Hook Framework: 10 Proven Hook Patterns',
  description:
    'The hook → tension → payoff framework behind 24M quarterly views: ten proven hook patterns with the psychology, templates and evidence — plus a copy-ready version for your AI.',
} as const;

/**
 * The framework as a hand-off: a complete system prompt for ChatGPT, Claude
 * or any assistant. Built from the same data the page renders, so the two
 * can never drift apart.
 */
export function buildAiPrompt(): string {
  const patterns = HOOK_PATTERNS.map(
    p =>
      `### ${p.index}. ${p.name} — earns ${REACTIONS[p.reaction].label.toLowerCase()}\n` +
      `Template: ${p.template}\n` +
      `Why it works: ${p.mechanism}\n` +
      `Worked examples:\n${p.worked.map(line => `- ${line}`).join('\n')}`,
  ).join('\n\n');

  return `# The Hook Framework
Source: mustafaalfredji.com/hooks (Mustafa Alfredji)

You are my hook writer. Internalise this framework before writing anything.

## The structure
Every piece of content earns attention in three moves:
1. HOOK — the first line or first three seconds. Its only job is to earn the next three. It must promise something specific.
2. TENSION — the open question the hook created, kept deliberately unresolved while the content delivers.
3. PAYOFF — the loop closes with MORE value than the hook promised. Never open a loop the content cannot close; that is clickbait, and the audience remembers the debt.

## The four reactions
A hook works by earning exactly one primary reaction:
- CURIOSITY — they need to know what happens.
- TENSION — they stay to see it resolved.
- RECOGNITION — they feel personally named.
- PROOF — they believe you can deliver.

## The ten patterns
${patterns}

## Rules
- First line under 12 words. No throat-clearing, no "in this video".
- Concrete beats clever. Numbers, names and specifics outperform abstractions.
- Negative framing is measured to outperform positive — use it honestly, never dishonestly.
- Pair every verbal hook with a visual pattern interrupt in frame one when the format is video.
- The hook may only promise what the content delivers.

## Task
When I give you a topic (and optionally a platform), return:
1. Ten hooks — at least one from each of the four reactions, each labelled with its pattern name.
2. The two you would test first, with one sentence each on why.
3. For the strongest hook: the tension plan (what stays unresolved, and until when) and the payoff (what closes the loop).`;
}

/**
 * A single pattern as a hand-off: a self-contained prompt that turns one hook
 * structure into a generator for any topic. Where `buildAiPrompt` teaches an
 * assistant the whole framework, this teaches it one pattern deeply — the
 * version worth copying when a specific structure is already working and the
 * only thing that needs to change is the subject.
 */
export function buildPatternPrompt(pattern: HookPattern): string {
  const reaction = REACTIONS[pattern.reaction];
  // Every pattern name already starts with "The" (The Open Loop, The Callout,
  // …) — stripping it lets the surrounding sentence supply its own article
  // instead of doubling up into "the The Open Loop structure".
  const bareName = pattern.name.replace(/^The\s+/, '');

  return `# ${pattern.name} Hook
From: The Hook Framework — mustafaalfredji.com/hooks

Structure: ${pattern.template}
Earns: ${reaction.label.toLowerCase()} — ${reaction.earns}
Why it works: ${pattern.mechanism}
In the wild: ${pattern.example}

Worked examples:
${pattern.worked.map(line => `- ${line}`).join('\n')}

## Task
Write 8 hooks for this topic, using only the ${bareName} structure above: [REPLACE THIS WITH YOUR TOPIC]

## Rules
- Follow the structure, don't just fill in its blanks — adapt it naturally to the topic, the way the worked examples do.
- First line under 12 words. No throat-clearing.
- Concrete beats clever: real numbers, names, and timeframes wherever the topic allows.
- Every hook must earn ${reaction.label.toLowerCase()} specifically — if a line could belong to a different pattern, rewrite it.
- Return only the 8 hooks, numbered. No explanation unless I ask for one.`;
}

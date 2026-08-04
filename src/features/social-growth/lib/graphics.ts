/**
 * Shared cast for the section graphics. Icons render server-side only —
 * importing them here keeps the roster identical everywhere it appears.
 */
import { FaLinkedinIn } from 'react-icons/fa6';
import { RiOpenaiFill } from 'react-icons/ri';
import {
  SiClaude,
  SiFacebook,
  SiGooglegemini,
  SiInstagram,
  SiSubstack,
  SiThreads,
  SiTiktok,
  SiX,
  SiYoutube,
} from 'react-icons/si';

/**
 * Every channel that shows up in the page's diagrams, with the brand hue it
 * wears wherever it appears — so the hub's Instagram and the Grow rain's
 * Instagram are the same pink, sourced once.
 *
 * Tints are each platform's own colour, pulled a shade darker where the
 * official value wouldn't hold its own against Bone. X and Threads really
 * are black, and graphite is the honest reading of that — two anchors in a
 * row of colour is what keeps the palette from turning into confetti.
 */
export const PLATFORMS = {
  instagram: { name: 'Instagram', Icon: SiInstagram, tint: '#d92e7f' },
  tiktok: { name: 'TikTok', Icon: SiTiktok, tint: '#e01e50' },
  youtube: { name: 'YouTube', Icon: SiYoutube, tint: '#d62b1f' },
  linkedin: { name: 'LinkedIn', Icon: FaLinkedinIn, tint: '#0a66c2' },
  facebook: { name: 'Facebook', Icon: SiFacebook, tint: '#1668d6' },
  substack: { name: 'Substack', Icon: SiSubstack, tint: '#e05a12' },
  x: { name: 'X', Icon: SiX, tint: '#17191c' },
  threads: { name: 'Threads', Icon: SiThreads, tint: '#17191c' },
} as const;

/**
 * The three assistants that recur across the page's diagrams: the problem
 * section's resetting context, the system hub's agents, and MySocial's
 * keep-meter.
 *
 * `tint` is each tool's own brand hue. Diagrams that want the roster to read
 * as real, named products opt into it; the rest ignore it and stay graphite.
 */
export const AI_TOOLS = [
  { name: 'ChatGPT', Icon: RiOpenaiFill, tint: '#0d8a6a' },
  { name: 'Claude', Icon: SiClaude, tint: '#c9603f' },
  { name: 'Gemini', Icon: SiGooglegemini, tint: '#5b57d8' },
];

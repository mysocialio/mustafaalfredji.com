import { motion, useReducedMotion } from 'framer-motion';

/**
 * Step 01 — Diagnose. Five suspects on a bench; a scan sweeps the row and
 * it's not the big obvious blocks that matter — the small one carries the
 * brass. "Usually it's not what you think", drawn as a loop. Static
 * "found" state when the visitor prefers reduced motion.
 *
 * Lives on the inverse band: hairlines use --ma-border-inverse and the
 * working color is slate lightened toward bone so it reads on graphite.
 */

const W = 200;
const H = 120;
const PAD = 16;
const BASE = 94;
const BLOCK_W = 20;
const CYCLE = 5.2;
const SWEEP = 1.8;

const SIGNAL = 'color-mix(in srgb, var(--ma-info) 52%, var(--ma-bone))';
const NEUTRAL = 'color-mix(in srgb, var(--ma-warm-stone) 26%, transparent)';

const HEIGHTS = [36, 22, 46, 15, 30]; // the small one is the real blocker
const BLOCKER = 3;
const SLOT = (W - PAD * 2) / HEIGHTS.length;

const BLOCKS = HEIGHTS.map((h, i) => ({
  h,
  x: PAD + SLOT * (i + 0.5) - BLOCK_W / 2,
  // when the sweep line crosses this block's center
  hit: SWEEP * ((i + 0.5) / HEIGHTS.length),
}));

// BLOCKER indexes into the fixed HEIGHTS list above; assert for
// noUncheckedIndexedAccess.
const FOUND_BLOCK = BLOCKS[BLOCKER]!;
const FOUND = FOUND_BLOCK.hit;

export default function DiagnoseScan() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      style={{
        position: 'relative',
        width: W,
        height: H,
        marginInline: 'auto',
      }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <line
          x1={PAD - 6}
          y1={BASE}
          x2={W - PAD + 6}
          y2={BASE}
          stroke="var(--ma-border-inverse)"
          strokeWidth="1"
        />
      </svg>

      {/* The suspects. The blocker is brass even at rest — the diagram's
          finished state is "found"; the sweep just relives the finding. */}
      {BLOCKS.map((block, i) => (
        <motion.span
          key={i}
          title={i === BLOCKER ? 'The real blocker' : undefined}
          style={{
            position: 'absolute',
            left: block.x,
            top: BASE - block.h,
            width: BLOCK_W,
            height: block.h,
            borderRadius: '2px 2px 0 0',
            background:
              i === BLOCKER ? 'var(--ma-material-brass)' : NEUTRAL,
          }}
          animate={
            reducedMotion || i !== BLOCKER
              ? undefined
              : {
                  opacity: [0.35, 0.35, 1, 1, 0.35],
                }
          }
          transition={{
            duration: CYCLE,
            times: [0, FOUND / CYCLE, (FOUND + 0.3) / CYCLE, 0.9, 1],
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* The sweep line, reading the row left to right. */}
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: PAD,
            top: 26,
            width: 1.5,
            height: BASE - 26,
            background: SIGNAL,
          }}
          animate={{
            x: [0, W - PAD * 2],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: SWEEP,
            times: [0, 0.08, 0.92, 1],
            repeat: Infinity,
            repeatDelay: CYCLE - SWEEP,
            ease: 'linear',
          }}
        />
      )}

      {/* Each suspect flashes as the sweep reads it. */}
      {!reducedMotion &&
        BLOCKS.map((block, i) => (
          <motion.span
            key={`flash-${i}`}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: block.x,
              top: BASE - block.h,
              width: BLOCK_W,
              height: block.h,
              borderRadius: '2px 2px 0 0',
              background: SIGNAL,
              opacity: 0,
            }}
            animate={{ opacity: [0, 0.8, 0] }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              repeatDelay: CYCLE - 0.5,
              delay: block.hit - 0.12,
              ease: 'easeOut',
            }}
          />
        ))}

      {/* The find: a brass ring pings off the small one. */}
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: FOUND_BLOCK.x - 7,
            top: BASE - FOUND_BLOCK.h - 7,
            width: BLOCK_W + 14,
            height: FOUND_BLOCK.h + 14,
            borderRadius: 6,
            border: '1px solid var(--ma-detail)',
          }}
          animate={{ scale: [0.7, 1.45], opacity: [0.65, 0] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            repeatDelay: CYCLE - 1,
            delay: FOUND,
            ease: 'easeOut',
          }}
        />
      )}
      {reducedMotion && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: FOUND_BLOCK.x - 7,
            top: BASE - FOUND_BLOCK.h - 7,
            width: BLOCK_W + 14,
            height: FOUND_BLOCK.h + 14,
            borderRadius: 6,
            border: '1px solid var(--ma-detail)',
            opacity: 0.5,
          }}
        />
      )}
    </div>
  );
}

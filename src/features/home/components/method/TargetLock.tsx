import { motion, useReducedMotion } from 'framer-motion';

/**
 * Step 02 — Set the target. A reticle on the inverse band: stray marks and
 * a loose blue ring converge on the center, and the brass dot locks in.
 * Vague ambition becoming a specific standard, drawn as a loop. Static
 * locked reticle when the visitor prefers reduced motion.
 */

const W = 200;
const H = 120;
const CX = W / 2;
const CY = 60;
const OUTER = 40;
const INNER = 16;
const CYCLE = 4.6;
const LOCK = 1.7; // when the convergence lands

const SIGNAL = 'color-mix(in srgb, var(--ma-info) 52%, var(--ma-bone))';

// Deterministic stray marks — the scattered "what does good even look
// like?" guesses that get pulled into one point.
const STRAYS = [
  { x: -62, y: -24, delay: 0.1 },
  { x: 56, y: -32, delay: 0.22 },
  { x: 34, y: 42, delay: 0.34 },
];

export default function TargetLock() {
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
          x1={10}
          y1={CY}
          x2={W - 10}
          y2={CY}
          stroke="var(--ma-border-inverse)"
          strokeWidth="1"
        />
        <line
          x1={CX}
          y1={10}
          x2={CX}
          y2={H - 10}
          stroke="var(--ma-border-inverse)"
          strokeWidth="1"
        />
        <circle
          cx={CX}
          cy={CY}
          r={OUTER}
          fill="none"
          stroke="var(--ma-border-inverse)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle
          cx={CX}
          cy={CY}
          r={INNER}
          fill="none"
          stroke="color-mix(in srgb, var(--ma-warm-stone) 55%, transparent)"
          strokeWidth="1"
        />
      </svg>

      {/* Stray guesses pulled into the center. */}
      {!reducedMotion &&
        STRAYS.map((stray, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: CX - 2,
              top: CY - 2,
              width: 4,
              height: 4,
              borderRadius: '50%',
              background: SIGNAL,
            }}
            initial={{ x: stray.x, y: stray.y, opacity: 0 }}
            animate={{
              x: [stray.x, 0],
              y: [stray.y, 0],
              opacity: [0, 0.85, 0.85, 0],
            }}
            transition={{
              duration: LOCK - stray.delay,
              times: [0, 0.2, 0.85, 1],
              repeat: Infinity,
              repeatDelay: CYCLE - (LOCK - stray.delay),
              delay: stray.delay,
              ease: 'easeIn',
            }}
          />
        ))}

      {/* The aim tightening: a loose ring contracting onto the inner ring. */}
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: CX - 46,
            top: CY - 46,
            width: 92,
            height: 92,
            borderRadius: '50%',
            border: `1px solid ${SIGNAL}`,
          }}
          animate={{ scale: [1.1, 0.35], opacity: [0, 0.85, 0] }}
          transition={{
            duration: LOCK,
            times: [0, 0.25, 1],
            repeat: Infinity,
            repeatDelay: CYCLE - LOCK,
            ease: 'easeInOut',
          }}
        />
      )}

      {/* The lock: brass ping off the center the moment it lands. */}
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: CX - 14,
            top: CY - 14,
            width: 28,
            height: 28,
            borderRadius: '50%',
            border: '1px solid var(--ma-detail)',
          }}
          animate={{ scale: [0.5, 1.8], opacity: [0.6, 0] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            repeatDelay: CYCLE - 0.9,
            delay: LOCK,
            ease: 'easeOut',
          }}
        />
      )}

      {/* Dead center. */}
      <motion.span
        title="The standard"
        style={{
          position: 'absolute',
          left: CX - 3.5,
          top: CY - 3.5,
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: 'var(--ma-material-brass)',
        }}
        animate={reducedMotion ? undefined : { scale: [1, 1, 1.6, 1, 1] }}
        transition={{
          duration: CYCLE,
          times: [0, LOCK / CYCLE, (LOCK + 0.25) / CYCLE, (LOCK + 0.5) / CYCLE, 1],
          repeat: Infinity,
          ease: 'easeOut',
        }}
      />
    </div>
  );
}

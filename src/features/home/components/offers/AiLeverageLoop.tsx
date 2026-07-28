import { motion, useReducedMotion } from 'framer-motion';

/**
 * The "Rebuild Your Business With AI" diagram: an operating schematic. Manual
 * work enters on the left as dull grey blocks, passes through the AI core,
 * and fans out the right side as three live rails — workflows, agents,
 * products. One task in, three systems out: leverage drawn as physics.
 * Runs as a quiet loop timed around the core; static schematic when the
 * visitor prefers reduced motion.
 */

const W = 240;
const H = 150;
const MID = H / 2;
const CORE = 40;
const CORE_X = 70;
const RAIL_END = 170;
const CYCLE = 3.8;

const IN_PATH = `M2 ${MID} H${CORE_X - CORE / 2}`;
const ARRIVE = 1.35;

const OUTPUTS = [
  { label: 'Workflows', y: 28, delay: 0 },
  { label: 'Agents', y: MID, delay: 0.12 },
  { label: 'Products', y: H - 28, delay: 0.24 },
].map(out => ({
  ...out,
  path:
    out.y === MID
      ? `M${CORE_X + CORE / 2} ${MID} H${RAIL_END}`
      : `M${CORE_X + CORE / 2} ${MID} C ${CORE_X + 60} ${MID}, ${CORE_X + 50} ${out.y}, ${RAIL_END} ${out.y}`,
}));

export default function AiLeverageLoop() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      style={{
        position: 'relative',
        width: W,
        height: H,
        marginInline: 'auto',
        fontFamily: 'var(--ma-font-mono)',
      }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <path
          d={IN_PATH}
          fill="none"
          stroke="var(--ma-border)"
          strokeWidth="1"
          strokeDasharray="1 4"
          strokeLinecap="round"
        />
        {OUTPUTS.map(out => (
          <path
            key={out.label}
            d={out.path}
            fill="none"
            stroke="var(--ma-border)"
            strokeWidth="1"
          />
        ))}
        {OUTPUTS.map(out => (
          <circle
            key={`end-${out.label}`}
            cx={RAIL_END}
            cy={out.y}
            r="2.5"
            fill="var(--ma-detail-strong)"
          />
        ))}
      </svg>

      {/* Manual work: one dull block at a time, drawn into the core. */}
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 6,
            height: 6,
            borderRadius: 1.5,
            background: 'var(--ma-graphite-70)',
            offsetPath: `path("${IN_PATH}")`,
            offsetRotate: '0deg',
          }}
          animate={{ offsetDistance: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: ARRIVE,
            times: [0, 0.15, 0.85, 1],
            repeat: Infinity,
            repeatDelay: CYCLE - ARRIVE,
            ease: 'easeIn',
          }}
        />
      )}

      {/* The core: everything routes through it, and it never breaks stride. */}
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: CORE_X - CORE / 2,
            top: MID - CORE / 2,
            width: CORE,
            height: CORE,
            borderRadius: 'var(--ma-radius-md)',
            border: '1px solid var(--ma-detail)',
          }}
          animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            repeatDelay: CYCLE - 1,
            delay: ARRIVE,
            ease: 'easeOut',
          }}
        />
      )}
      <motion.span
        style={{
          position: 'absolute',
          left: CORE_X - CORE / 2,
          top: MID - CORE / 2,
          display: 'grid',
          placeItems: 'center',
          width: CORE,
          height: CORE,
          borderRadius: 'var(--ma-radius-md)',
          background: 'var(--ma-surface-inverse)',
          color: 'var(--ma-text-on-inverse)',
          fontSize: 12,
          letterSpacing: '0.08em',
          boxShadow: 'var(--ma-shadow-sm)',
        }}
        animate={reducedMotion ? undefined : { scale: [1, 1.05, 1] }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          repeatDelay: CYCLE - 0.6,
          delay: ARRIVE - 0.15,
          ease: 'easeInOut',
        }}
      >
        AI
      </motion.span>

      {/* Leverage: one block in, three live rails out. */}
      {!reducedMotion &&
        OUTPUTS.map(out => (
          <motion.span
            key={`pulse-${out.label}`}
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: 5,
              height: 5,
              borderRadius: '50%',
              background: 'var(--ma-info)',
              offsetPath: `path("${out.path}")`,
              offsetRotate: '0deg',
            }}
            animate={{ offsetDistance: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 0.9,
              times: [0, 0.2, 0.85, 1],
              repeat: Infinity,
              repeatDelay: CYCLE - 0.9,
              delay: ARRIVE + 0.35 + out.delay,
              ease: 'easeOut',
            }}
          />
        ))}

      {OUTPUTS.map(out => (
        <motion.span
          key={`label-${out.label}`}
          style={{
            position: 'absolute',
            left: RAIL_END + 8,
            top: out.y,
            color: 'var(--ma-text-meta)',
            fontSize: 9.5,
            letterSpacing: 'var(--ma-tracking-wide)',
            textTransform: 'uppercase',
            transform: 'translateY(-50%)',
          }}
          animate={
            reducedMotion
              ? undefined
              : {
                  color: [
                    'var(--ma-text-meta)',
                    'var(--ma-info-strong)',
                    'var(--ma-text-meta)',
                  ],
                }
          }
          transition={{
            duration: 0.8,
            repeat: Infinity,
            repeatDelay: CYCLE - 0.8,
            delay: ARRIVE + 1.1 + out.delay,
            ease: 'easeInOut',
          }}
        >
          {out.label}
        </motion.span>
      ))}
    </div>
  );
}

import { motion, useReducedMotion } from 'framer-motion';
import type { CSSProperties } from 'react';

/**
 * Step 03 — Build the system. A closed loop with three stations — cue,
 * action, reward — and dots that never stop riding it. No start button,
 * no willpower: the brass check at the center just keeps getting fed.
 * Static loop schematic when the visitor prefers reduced motion.
 */

const W = 200;
const H = 120;
const CX = W / 2;
const CY = 62;
const R = 40;
const NODE = 12;
const CYCLE = 5;

const SIGNAL = 'color-mix(in srgb, var(--ma-info) 52%, var(--ma-bone))';
const NEUTRAL = 'color-mix(in srgb, var(--ma-warm-stone) 22%, transparent)';

// One closed clockwise circle, shared by the rail and the riders.
const LOOP = `M ${CX} ${CY - R} A ${R} ${R} 0 1 1 ${CX - 0.01} ${CY - R}`;

const STATIONS = [
  { label: 'Cue', angle: -90, frac: 0 },
  { label: 'Action', angle: 30, frac: 1 / 3 },
  { label: 'Reward', angle: 150, frac: 2 / 3 },
].map(station => {
  const rad = (station.angle * Math.PI) / 180;
  return {
    ...station,
    x: CX + Math.cos(rad) * R,
    y: CY + Math.sin(rad) * R,
  };
});

function labelStyle(station: (typeof STATIONS)[number]): CSSProperties {
  if (station.angle === -90) {
    return {
      left: station.x,
      top: station.y - NODE / 2 - 6,
      transform: 'translate(-50%, -100%)',
    };
  }
  if (station.angle === 30) {
    return {
      left: station.x + NODE / 2 + 8,
      top: station.y,
      transform: 'translateY(-50%)',
    };
  }
  return {
    left: station.x - NODE / 2 - 8,
    top: station.y,
    transform: 'translate(-100%, -50%)',
  };
}

export default function SystemLoop() {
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
        <circle
          cx={CX}
          cy={CY}
          r={R}
          fill="none"
          stroke="var(--ma-border-inverse)"
          strokeWidth="1"
        />
      </svg>

      {/* The stations. */}
      {STATIONS.map(station => (
        <motion.span
          key={station.label}
          title={station.label}
          style={{
            position: 'absolute',
            left: station.x - NODE / 2,
            top: station.y - NODE / 2,
            width: NODE,
            height: NODE,
            borderRadius: 3,
            border: '1px solid var(--ma-border-inverse)',
            background: NEUTRAL,
          }}
          animate={reducedMotion ? undefined : { scale: [1, 1.35, 1] }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            // two riders half a cycle apart → each station fires twice a lap
            repeatDelay: CYCLE / 2 - 0.5,
            delay: station.frac * CYCLE - 0.15,
            ease: 'easeInOut',
          }}
        />
      ))}

      {STATIONS.map(station => (
        <motion.span
          key={`label-${station.label}`}
          style={{
            position: 'absolute',
            color: 'var(--ma-text-muted-on-inverse)',
            fontSize: 9.5,
            letterSpacing: 'var(--ma-tracking-wide)',
            textTransform: 'uppercase',
            ...labelStyle(station),
          }}
          animate={
            reducedMotion
              ? undefined
              : {
                  color: [
                    'var(--ma-text-muted-on-inverse)',
                    SIGNAL,
                    'var(--ma-text-muted-on-inverse)',
                  ],
                }
          }
          transition={{
            duration: 0.6,
            repeat: Infinity,
            repeatDelay: CYCLE / 2 - 0.6,
            delay: station.frac * CYCLE - 0.15,
            ease: 'easeInOut',
          }}
        >
          {station.label}
        </motion.span>
      ))}

      {/* The riders: always moving, never restarted by anyone. */}
      {!reducedMotion &&
        [0, CYCLE / 2].map(delay => (
          <motion.span
            key={`rider-${delay}`}
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: 5,
              height: 5,
              borderRadius: '50%',
              background: SIGNAL,
              offsetPath: `path("${LOOP}")`,
              offsetRotate: '0deg',
            }}
            animate={{ offsetDistance: ['0%', '100%'] }}
            transition={{
              duration: CYCLE,
              repeat: Infinity,
              delay,
              ease: 'linear',
            }}
          />
        ))}

      {/* The payoff: the system keeps stamping the day done. */}
      <motion.span
        style={{
          position: 'absolute',
          left: CX - 14,
          top: CY - 14,
          display: 'grid',
          placeItems: 'center',
          width: 28,
          height: 28,
          borderRadius: '50%',
          background: 'var(--ma-material-brass)',
          color: 'var(--ma-graphite)',
          fontSize: 13,
          fontWeight: 600,
          boxShadow: 'var(--ma-shadow-sm)',
        }}
        animate={reducedMotion ? undefined : { scale: [1, 1.08, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        ✓
      </motion.span>
    </div>
  );
}

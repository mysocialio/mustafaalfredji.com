import { motion, useReducedMotion } from 'framer-motion';
import { FiUser } from 'react-icons/fi';

/**
 * The Founders door — the pull, drawn as gravity. Four market streams
 * (leads, money, collabs, eyes) ride rails right-to-left into one founder
 * chip: the only inbound flow on the page, because that is the whole
 * argument. Leads is the star — it sends a flock of three brass dots per
 * cycle while the others send one — and the chip answers each arrival
 * cluster with a brass ring. Static schematic under reduced motion.
 */

const W = 240;
const H = 120;
const MID = H / 2;
const CHIP = 34;
const CHIP_X = 36;
const RAIL_START = 170;
const CYCLE = 5.2;
const TRAVEL = 1.2;

const rail = (y: number) =>
  `M${RAIL_START} ${y} C 122 ${y}, 104 ${MID}, ${CHIP_X + CHIP / 2 + 2} ${MID}`;

/**
 * One entry per traveling dot; leads owns three so the stream reads as a
 * flock. Departures overlap so arrivals land as one cluster (1.4–2.7s),
 * which the chip ring answers in a single brass beat.
 */
const STREAMS = [
  { label: 'Leads', y: 15, star: true, departures: [0.2, 0.55, 0.9] },
  { label: 'Money', y: 45, star: false, departures: [1.5] },
  { label: 'Collabs', y: 75, star: false, departures: [1.1] },
  { label: 'Eyes', y: 105, star: false, departures: [0.7] },
] as const;

const FIRST_ARRIVAL = STREAMS[0].departures[0] + TRAVEL;

export default function FounderPullLoop() {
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
        {STREAMS.map(stream => (
          <path
            key={stream.label}
            d={rail(stream.y)}
            fill="none"
            stroke={
              stream.star
                ? 'color-mix(in srgb, var(--ma-detail) 55%, var(--ma-border))'
                : 'var(--ma-border)'
            }
            strokeWidth="1"
          />
        ))}
        {STREAMS.map(stream => (
          <circle
            key={`src-${stream.label}`}
            cx={RAIL_START}
            cy={stream.y}
            r="3"
            fill="var(--ma-surface-raised)"
            stroke={
              stream.star ? 'var(--ma-detail-strong)' : 'var(--ma-border-strong)'
            }
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* The market: each stream is named at its source. */}
      {STREAMS.map(stream => (
        <motion.span
          key={`label-${stream.label}`}
          style={{
            position: 'absolute',
            left: RAIL_START + 10,
            top: stream.y,
            color: stream.star ? 'var(--ma-detail-strong)' : 'var(--ma-text-meta)',
            fontSize: 9.5,
            fontWeight: stream.star ? 600 : 400,
            letterSpacing: 'var(--ma-tracking-wide)',
            textTransform: 'uppercase',
            transform: 'translateY(-50%)',
          }}
          animate={
            reducedMotion || stream.star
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
            duration: 0.7,
            repeat: Infinity,
            repeatDelay: CYCLE - 0.7,
            delay: stream.departures[0],
            ease: 'easeInOut',
          }}
        >
          {stream.label}
        </motion.span>
      ))}

      {/* The flocking: dots ride the rails home, pulled in — easeIn, so the
          attraction visibly strengthens as they near the founder. */}
      {!reducedMotion &&
        STREAMS.flatMap(stream =>
          stream.departures.map((departure, i) => (
            <motion.span
              key={`dot-${stream.label}-${i}`}
              aria-hidden="true"
              style={{
                position: 'absolute',
                width: stream.star ? 5.5 : 4.5,
                height: stream.star ? 5.5 : 4.5,
                borderRadius: '50%',
                background: stream.star
                  ? 'var(--ma-detail-strong)'
                  : 'var(--ma-info)',
                offsetPath: `path("${rail(stream.y)}")`,
                offsetRotate: '0deg',
              }}
              animate={{ offsetDistance: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: TRAVEL,
                times: [0, 0.12, 0.9, 1],
                repeat: Infinity,
                repeatDelay: CYCLE - TRAVEL,
                delay: departure,
                ease: 'easeIn',
              }}
            />
          ))
        )}

      {/* The founder answers the arrival cluster: one brass ring per cycle. */}
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: CHIP_X - CHIP / 2,
            top: MID - CHIP / 2,
            width: CHIP,
            height: CHIP,
            borderRadius: '50%',
            border: '1px solid var(--ma-detail)',
          }}
          animate={{ scale: [0.8, 1.7], opacity: [0.55, 0] }}
          transition={{
            duration: 1.1,
            repeat: Infinity,
            repeatDelay: CYCLE - 1.1,
            delay: FIRST_ARRIVAL,
            ease: 'easeOut',
          }}
        />
      )}

      <motion.span
        title="You"
        style={{
          position: 'absolute',
          left: CHIP_X - CHIP / 2,
          top: MID - CHIP / 2,
          display: 'grid',
          placeItems: 'center',
          width: CHIP,
          height: CHIP,
          border: '1px solid color-mix(in srgb, var(--ma-info) 45%, var(--ma-border))',
          borderRadius: '50%',
          background: 'var(--ma-surface-raised)',
          color: 'var(--ma-graphite-70)',
          boxShadow: 'var(--ma-shadow-xs)',
        }}
        animate={reducedMotion ? undefined : { scale: [1, 1.08, 1] }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          repeatDelay: CYCLE - 1.6,
          delay: FIRST_ARRIVAL - 0.15,
          ease: 'easeInOut',
        }}
      >
        <FiUser size={15} />
      </motion.span>

      <span
        style={{
          position: 'absolute',
          left: CHIP_X,
          top: MID + CHIP / 2 + 6,
          color: 'var(--ma-text-meta)',
          fontSize: 9.5,
          letterSpacing: 'var(--ma-tracking-wide)',
          textTransform: 'uppercase',
          transform: 'translateX(-50%)',
        }}
      >
        You
      </span>
    </div>
  );
}

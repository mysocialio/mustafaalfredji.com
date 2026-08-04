import { motion, useAnimationFrame, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import { FiEye, FiSettings } from 'react-icons/fi';

/**
 * The Monetise machine: a mint that never stops printing.
 *
 * The whole stage is one 1.2s beat, and every beat is the same trade — a
 * person walks in off the street and into the mouth, the press stamps, three
 * bills fountain out of the nozzle and rain onto the pile, the totalizer
 * clicks up another $220. Nothing waits for a cycle to come round: four
 * people are always walking in, three or four bills are always in the air,
 * and both readouts — views on the left, cash on the machine — only ever
 * go up.
 *
 * The composition uses the full height on purpose: the crowd streams in
 * along the ground, the tower stands the whole height of the stage, and the
 * money arcs over the top of it before falling to the pile on the right.
 *
 * Geometry is stage pixels: a 240×220 diorama (the site's island convention)
 * that the .astro wrapper scales through --machine-scale, with the root
 * compensating its own layout height so the scale never eats the caption.
 *
 * Reduced motion is the finished story, not a freeze-frame: the queue holds
 * at the door, a bill sits half-printed in the nozzle, the pile is already
 * tall and both readouts already show a number.
 */

const W = 240;
const H = 220;
const BASE = 198; // ground line — everything stands on it

/** One beat: one view in, one payout out. Every clock on the stage is this. */
const BEAT = 1.2;
const PER_VIEW = 220;
const START_TOTAL = 12480;

/** The views readout, climbing at the same beat as the money. */
const START_VIEWS = 1284000;
const PER_BEAT_VIEWS = 12400;

/** The crowd: four people in view at a time, one walking in every beat. */
const CROWD = 4;
const WALK = BEAT * CROWD;
const WALK_FROM = -30;
const WALK_TO = 70;

/** One person: 18×32, standing on the ground line. */
const FIG_W = 18;
const FIG_H = 32;
const STEP = 0.5; // one stride cycle

/** Machine footprint: base body, collar, head, nozzle. */
const MB = { x: 78, y: 132, w: 76 }; // base body, standing on BASE
const MH = { x: 90, y: 62, w: 56, h: 64 }; // the head, tucked under the collar
const NOZZLE = { x: 108, w: 16, y: 50 };

/** How long a bill is in the air, and how far the pile sits from the wall. */
const FLIGHT = 1.35;
const PILE = { x: 174, w: 46, h: 45 };

/** Bill artwork: 46×20, guilloche hinted with dashes, value in the oval. */
const BILLS = {
  hundred: { value: '100', tint: 'var(--ma-detail)', strong: 'var(--ma-detail-strong)' },
  twenty: { value: '20', tint: 'var(--ma-info)', strong: 'var(--ma-info-strong)' },
} as const;

type BillSpec = (typeof BILLS)[keyof typeof BILLS];

/**
 * The payout burst: two hundreds and a twenty, 0.18s apart, each riding its
 * own parabola out of the nozzle and down onto the pile. Every bill loops on
 * a two-beat clock; the second group runs a beat behind the first, so a burst
 * leaves the nozzle every single beat and the fountain never has a gap.
 */
const BURST: { bill: BillSpec; path: string; spin: number; offset: number }[] = [
  { bill: BILLS.hundred, path: 'M116 50 Q 160 -60 197 163', spin: 14, offset: 0 },
  { bill: BILLS.twenty, path: 'M116 50 Q 152 -44 188 166', spin: -10, offset: 0.18 },
  { bill: BILLS.hundred, path: 'M116 50 Q 168 -70 206 167', spin: 18, offset: 0.36 },
];

const FLYERS = [...BURST, ...BURST.map((flyer) => ({ ...flyer, offset: flyer.offset + BEAT }))];

/** The landed pile, bottom-up. */
const STACK: { bill: BillSpec; tilt: number }[] = [
  { bill: BILLS.hundred, tilt: -2 },
  { bill: BILLS.twenty, tilt: 1.5 },
  { bill: BILLS.hundred, tilt: -1 },
  { bill: BILLS.hundred, tilt: 2 },
  { bill: BILLS.twenty, tilt: -1.5 },
];

/** Landing phases inside the beat: launch offset + flight, wrapped. */
const LANDINGS = BURST.map((flyer) => (flyer.offset + FLIGHT) % BEAT);
const LAST_LANDING = BURST[BURST.length - 1]!.offset + FLIGHT;

/** Deterministic on the server and the client alike — no Intl drift. */
const count = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const money = (n: number) => `$${count(n)}`;

function Bill({ spec }: { spec: BillSpec }) {
  return (
    <svg width="46" height="20" viewBox="0 0 46 20" aria-hidden="true" style={{ display: 'block' }}>
      <rect
        x="0.5"
        y="0.5"
        width="45"
        height="19"
        rx="2"
        fill={`color-mix(in srgb, ${spec.tint} 10%, var(--ma-surface-raised))`}
        stroke={`color-mix(in srgb, ${spec.tint} 55%, var(--ma-border))`}
      />
      <rect
        x="3"
        y="3"
        width="40"
        height="14"
        rx="1"
        fill="none"
        stroke={`color-mix(in srgb, ${spec.tint} 30%, transparent)`}
      />
      <line
        x1="6"
        y1="10"
        x2="14"
        y2="10"
        stroke={`color-mix(in srgb, ${spec.tint} 40%, transparent)`}
        strokeDasharray="1 1.5"
      />
      <line
        x1="32"
        y1="10"
        x2="40"
        y2="10"
        stroke={`color-mix(in srgb, ${spec.tint} 40%, transparent)`}
        strokeDasharray="1 1.5"
      />
      <ellipse
        cx="23"
        cy="10"
        rx="6.5"
        ry="7"
        fill={`color-mix(in srgb, ${spec.tint} 12%, transparent)`}
        stroke={`color-mix(in srgb, ${spec.tint} 45%, transparent)`}
      />
      <text
        x="23"
        y="12.6"
        textAnchor="middle"
        fontFamily="var(--ma-font-mono)"
        fontSize="7"
        fontWeight="600"
        fill={spec.strong}
      >
        {spec.value}
      </text>
    </svg>
  );
}

/**
 * One person, walking in: head, torso, and limbs that scissor around the hip
 * and the shoulder on a half-second stride, with the body rising a pixel on
 * each step. `phase` flips the stride so neighbours in the crowd are never
 * marching in lockstep; `walking` off is the reduced-motion pose.
 */
function Walker({ walking, phase = 0 }: { walking: boolean; phase?: number }) {
  const stride = (from: number) => ({
    animate: walking ? { rotate: [from, -from, from] } : undefined,
    transition: {
      duration: STEP,
      repeat: Infinity,
      ease: 'easeInOut' as const,
      delay: phase,
    },
  });
  const limb = (origin: string) => ({
    transformOrigin: origin,
    transformBox: 'view-box' as const,
  });

  return (
    <motion.svg
      width={FIG_W}
      height={FIG_H}
      viewBox="0 0 18 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      style={{ display: 'block', overflow: 'visible' }}
      animate={walking ? { y: [0, -1.2, 0, -1.2, 0] } : undefined}
      transition={{
        duration: STEP,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: phase,
      }}
    >
      <circle cx="9" cy="4.6" r="4" fill="var(--ma-surface-raised)" />
      <line x1="9" y1="8.8" x2="9" y2="20" />
      <motion.line x1="9" y1="12.4" x2="4.4" y2="17" style={limb('9px 12.4px')} {...stride(-14)} />
      <motion.line x1="9" y1="12.4" x2="13.6" y2="17" style={limb('9px 12.4px')} {...stride(14)} />
      <motion.line x1="9" y1="20" x2="4.2" y2="31" style={limb('9px 20px')} {...stride(17)} />
      <motion.line x1="9" y1="20" x2="13.8" y2="31" style={limb('9px 20px')} {...stride(-17)} />
    </motion.svg>
  );
}

export default function MoneyMachine() {
  const reducedMotion = useReducedMotion();

  /**
   * The two readouts: real state, ticking one beat's worth off the same
   * elapsed clock the animations run on, so they stay in step forever and
   * genuinely only ever climb. Views count up as each person walks in; the
   * money lands a beat later, with the burst.
   */
  const [beats, setBeats] = useState(0);
  const ticked = useRef(0);

  useAnimationFrame((t) => {
    if (reducedMotion) return;
    const next = Math.max(0, Math.floor((t - LAST_LANDING * 1000) / (BEAT * 1000)) + 1);
    if (next !== ticked.current) {
      ticked.current = next;
      setBeats(next);
    }
  });

  const printed = START_TOTAL + beats * PER_VIEW;
  const views = START_VIEWS + beats * PER_BEAT_VIEWS;

  return (
    <div
      style={{
        position: 'relative',
        width: W,
        height: H,
        marginInline: 'auto',
        marginBlockEnd: `calc((var(--machine-scale, 1) - 1) * ${H}px)`,
        fontFamily: 'var(--ma-font-mono)',
        transform: 'scale(var(--machine-scale, 1))',
        transformOrigin: 'top center',
      }}
    >
      {/* The ground the crowd walks in on, with a conveyor of dashes running
          along the stretch in front of the door. */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
        }}
      >
        <line x1="0" y1={BASE} x2={W} y2={BASE} stroke="var(--ma-border)" strokeWidth="1" />
        {!reducedMotion && (
          <motion.line
            x1="0"
            y1={BASE}
            x2={MB.x - 4}
            y2={BASE}
            stroke="var(--ma-info)"
            strokeWidth="1"
            strokeDasharray="3 6"
            opacity="0.5"
            animate={{ strokeDashoffset: [0, -18] }}
            transition={{ duration: 1, ease: 'linear', repeat: Infinity }}
          />
        )}
      </svg>

      {/* The views readout: the other number that only goes up. */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          top: 14,
          display: 'inline-flex',
          gap: 5,
          alignItems: 'center',
          padding: '3px 7px',
          border: '1px solid color-mix(in srgb, var(--ma-info) 34%, var(--ma-border))',
          borderRadius: 'var(--ma-radius-pill)',
          background: 'color-mix(in srgb, var(--ma-info) 7%, var(--ma-surface-raised))',
          boxShadow: 'var(--ma-shadow-xs)',
          color: 'var(--ma-info-strong)',
          fontSize: 10,
          letterSpacing: '0.02em',
          lineHeight: 1,
        }}
      >
        <FiEye size={11} />
        {count(views)}
      </span>

      {/* The crowd, always four deep: people walk in off the left and get
          swallowed by the door, one every beat. Negative delays pre-fill the
          street so the very first frame is already mid-stream. */}
      {!reducedMotion &&
        Array.from({ length: CROWD }, (_, i) => (
          <motion.span
            key={`walker-${i}`}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              top: BASE - FIG_H,
              color: 'var(--ma-info-strong)',
            }}
            animate={{ x: [WALK_FROM, WALK_TO], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: WALK,
              repeat: Infinity,
              ease: 'linear',
              delay: (i - CROWD) * BEAT,
              opacity: {
                duration: WALK,
                times: [0, 0.08, 0.84, 1],
                repeat: Infinity,
                ease: 'linear',
                delay: (i - CROWD) * BEAT,
              },
            }}
          >
            <Walker walking phase={(i % 2) * (STEP / 2)} />
          </motion.span>
        ))}

      {/* Reduced motion: the queue waits at the door. */}
      {reducedMotion &&
        [0, 1, 2].map((i) => (
          <span
            key={`queued-${i}`}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: WALK_TO - i * 22,
              top: BASE - FIG_H,
              color: 'var(--ma-info-strong)',
            }}
          >
            <Walker walking={false} />
          </span>
        ))}

      {/* THE MINT. The whole tower thumps on its own base as each person walks
          in, and keeps working through it. */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: W,
          height: BASE,
          transformOrigin: `${MB.x + MB.w / 2}px ${BASE}px`,
          zIndex: 1,
        }}
        animate={
          reducedMotion ? undefined : { scaleY: [1, 0.985, 1.006, 1], scaleX: [1, 1.01, 0.997, 1] }
        }
        transition={{
          duration: 0.5,
          repeat: Infinity,
          repeatDelay: BEAT - 0.5,
          ease: 'easeOut',
        }}
      >
        {/* Base body: the works and the intake mouth. */}
        <div
          title="The machine"
          style={{
            position: 'absolute',
            left: MB.x,
            top: MB.y,
            width: MB.w,
            height: BASE - MB.y,
            border: '1px solid var(--ma-border)',
            borderRadius: 'var(--ma-radius-md)',
            background: 'var(--ma-surface-raised)',
            boxShadow: 'var(--ma-shadow-sm)',
          }}
        >
          {/* The works: one gear, always turning. */}
          <motion.span
            style={{
              position: 'absolute',
              left: 8,
              top: 16,
              display: 'grid',
              placeItems: 'center',
              color: 'var(--ma-graphite-70)',
            }}
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
          >
            <FiSettings size={24} />
          </motion.span>

          {/* The press: a plate on a stem, stamping the bed once a beat as the
              person goes in. */}
          <motion.span
            style={{
              position: 'absolute',
              left: 42,
              top: 6,
              width: 22,
              height: 18,
            }}
            animate={reducedMotion ? undefined : { y: [0, 9, 0] }}
            transition={{
              duration: 0.45,
              repeat: Infinity,
              repeatDelay: BEAT - 0.45,
              ease: 'easeIn',
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: 10,
                top: 0,
                width: 2,
                height: 11,
                background: 'var(--ma-graphite-12)',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: 10,
                width: 22,
                height: 7,
                borderRadius: 1,
                background: 'var(--ma-graphite-12)',
              }}
            />
          </motion.span>
          <span
            style={{
              position: 'absolute',
              left: 40,
              top: 33,
              width: 26,
              height: 2,
              borderRadius: 1,
              background: 'var(--ma-border)',
            }}
          />

          {/* The door in the left face, standing on the ground. It flushes as
              each person disappears through it. */}
          <motion.span
            style={{
              position: 'absolute',
              left: 1,
              top: BASE - MB.y - FIG_H - 2,
              width: 10,
              height: FIG_H + 1,
              border: '1px solid var(--ma-border)',
              borderRadius: '5px 5px 0 0',
              background: 'var(--ma-surface-sunken)',
            }}
            animate={
              reducedMotion
                ? undefined
                : {
                    background: [
                      'var(--ma-surface-sunken)',
                      'color-mix(in srgb, var(--ma-info) 32%, var(--ma-surface-sunken))',
                      'var(--ma-surface-sunken)',
                    ],
                  }
            }
            transition={{
              duration: 0.4,
              repeat: Infinity,
              repeatDelay: BEAT - 0.4,
              ease: 'easeOut',
            }}
          />
        </div>

        {/* The collar between base and head. */}
        <span
          style={{
            position: 'absolute',
            left: MB.x - 6,
            top: MH.y + MH.h - 1,
            width: MB.w + 12,
            height: 8,
            border: '1px solid var(--ma-border)',
            borderRadius: 2,
            background: 'var(--ma-surface-raised)',
          }}
        />

        {/* The head: the nameplate, the totalizer, the print lamps. */}
        <div
          style={{
            position: 'absolute',
            left: MH.x,
            top: MH.y,
            width: MH.w,
            height: MH.h,
            border: '1px solid var(--ma-border)',
            borderRadius: 'var(--ma-radius-md)',
            background: 'var(--ma-surface-raised)',
            boxShadow: 'var(--ma-shadow-xs)',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: 5,
              left: 0,
              right: 0,
              color: 'var(--ma-text-meta)',
              fontSize: 7,
              letterSpacing: '0.06em',
              textAlign: 'center',
              textTransform: 'uppercase',
            }}
          >
            The Mint
          </span>

          {/* The totalizer: the number on this display only goes up, and it
              flares brass on the beat it clicks over. */}
          <motion.span
            style={{
              position: 'absolute',
              top: 17,
              left: 5,
              display: 'grid',
              overflow: 'hidden',
              placeItems: 'center',
              width: MH.w - 10,
              height: 15,
              border: '1px solid color-mix(in srgb, var(--ma-detail) 45%, var(--ma-border))',
              borderRadius: 2,
              background: 'var(--ma-surface-sunken)',
              color: 'var(--ma-detail-strong)',
              fontSize: 9,
              letterSpacing: '0.02em',
              lineHeight: 1,
            }}
            animate={
              reducedMotion
                ? undefined
                : {
                    borderColor: [
                      'color-mix(in srgb, var(--ma-detail) 45%, var(--ma-border))',
                      'var(--ma-detail-strong)',
                      'color-mix(in srgb, var(--ma-detail) 45%, var(--ma-border))',
                    ],
                    background: [
                      'var(--ma-surface-sunken)',
                      'color-mix(in srgb, var(--ma-detail) 22%, var(--ma-surface-sunken))',
                      'var(--ma-surface-sunken)',
                    ],
                  }
            }
            transition={{
              duration: 0.42,
              repeat: Infinity,
              repeatDelay: BEAT - 0.42,
              delay: LAST_LANDING,
              ease: 'easeOut',
            }}
          >
            {money(printed)}
          </motion.span>

          {/* Print lamps: one flashes per bill leaving the nozzle. */}
          {BURST.map((flyer, i) => (
            <span
              key={`lamp-${i}`}
              style={{
                position: 'absolute',
                top: 40,
                left: 17 + i * 9,
                width: 5,
                height: 5,
                border: '1px solid var(--ma-border)',
                borderRadius: '50%',
                background: 'var(--ma-surface-sunken)',
              }}
            >
              {!reducedMotion && (
                <motion.span
                  style={{
                    position: 'absolute',
                    inset: -1,
                    borderRadius: '50%',
                    background: 'var(--ma-detail-strong)',
                  }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{
                    duration: 0.34,
                    repeat: Infinity,
                    repeatDelay: BEAT - 0.34,
                    delay: flyer.offset,
                    ease: 'easeOut',
                  }}
                />
              )}
            </span>
          ))}

          {/* Vents. */}
          {[52, 56].map((top) => (
            <span
              key={`vent-${top}`}
              style={{
                position: 'absolute',
                left: 14,
                top,
                width: MH.w - 28,
                height: 1,
                background: 'var(--ma-border)',
              }}
            />
          ))}
        </div>

        {/* The nozzle the money comes out of. */}
        <span
          style={{
            position: 'absolute',
            left: NOZZLE.x,
            top: NOZZLE.y,
            width: NOZZLE.w,
            height: MH.y - NOZZLE.y + 4,
            border: '1px solid var(--ma-border)',
            borderRadius: '2px 2px 0 0',
            background: 'var(--ma-surface-raised)',
          }}
        />
        <span
          style={{
            position: 'absolute',
            left: NOZZLE.x + 2,
            top: NOZZLE.y + 2,
            width: NOZZLE.w - 4,
            height: 1,
            background: 'var(--ma-graphite-12)',
          }}
        />
      </motion.div>

      {/* The fountain: bills ride their own parabolas over the tower and down
          onto the pile. Rails and riders share the exact same path string. */}
      {!reducedMotion &&
        FLYERS.map((flyer, i) => (
          <motion.span
            key={`flyer-${i}`}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              offsetPath: `path("${flyer.path}")`,
              offsetRotate: '0deg',
            }}
            animate={{ offsetDistance: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: FLIGHT,
              repeat: Infinity,
              repeatDelay: BEAT * 2 - FLIGHT,
              delay: flyer.offset,
              ease: 'linear',
              opacity: {
                duration: FLIGHT,
                times: [0, 0.06, 0.88, 1],
                repeat: Infinity,
                repeatDelay: BEAT * 2 - FLIGHT,
                delay: flyer.offset,
                ease: 'linear',
              },
            }}
          >
            <motion.span
              style={{ display: 'block' }}
              animate={{
                rotate: [-4, flyer.spin / 2, flyer.spin],
                scale: [0.6, 1, 1],
              }}
              transition={{
                duration: FLIGHT,
                times: [0, 0.5, 1],
                repeat: Infinity,
                repeatDelay: BEAT * 2 - FLIGHT,
                delay: flyer.offset,
                ease: 'easeOut',
                scale: {
                  duration: FLIGHT,
                  times: [0, 0.12, 1],
                  repeat: Infinity,
                  repeatDelay: BEAT * 2 - FLIGHT,
                  delay: flyer.offset,
                  ease: 'easeOut',
                },
              }}
            >
              <Bill spec={flyer.bill} />
            </motion.span>
          </motion.span>
        ))}

      {/* Reduced motion: a bill sits half-printed in the nozzle. */}
      {reducedMotion && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: NOZZLE.x - 15,
            top: NOZZLE.y - 14,
          }}
        >
          <Bill spec={BILLS.hundred} />
        </span>
      )}

      {/* The pile: squashes under each of the three landings, every beat. */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: PILE.x,
          top: BASE - PILE.h,
          width: PILE.w,
          height: PILE.h,
          transformOrigin: 'bottom center',
        }}
        animate={
          reducedMotion
            ? undefined
            : {
                scaleY: [1, 0.94, 1, 0.94, 1, 0.94, 1, 1],
                scaleX: [1, 1.02, 1, 1.02, 1, 1.02, 1, 1],
              }
        }
        transition={{
          duration: BEAT,
          times: [
            0,
            LANDINGS[0]! / BEAT,
            (LANDINGS[0]! + 0.09) / BEAT,
            LANDINGS[1]! / BEAT,
            (LANDINGS[1]! + 0.09) / BEAT,
            LANDINGS[2]! / BEAT,
            (LANDINGS[2]! + 0.09) / BEAT,
            1,
          ],
          repeat: Infinity,
          delay: LAST_LANDING - LANDINGS[2]!,
          ease: 'easeOut',
        }}
      >
        {STACK.map((layer, i) => (
          <span
            key={`stack-${i}`}
            style={{
              position: 'absolute',
              left: 0,
              bottom: 1 + i * 6,
              transform: `rotate(${layer.tilt}deg)`,
            }}
          >
            <Bill spec={layer.bill} />
          </span>
        ))}
      </motion.div>

      {/* Cha-ching: one brass ring off the pile as the burst lands. No text
          down here — the falling bills own this lane, and the totalizer on
          the machine is where the number is read. */}
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: PILE.x - 9,
            top: BASE - 13,
            width: PILE.w + 18,
            height: 13,
            border: '1px solid var(--ma-detail-strong)',
            borderRadius: 'var(--ma-radius-pill)',
          }}
          animate={{ scale: [0.7, 1.25], opacity: [0, 0.5, 0] }}
          transition={{
            duration: 0.7,
            repeat: Infinity,
            repeatDelay: BEAT - 0.7,
            delay: LAST_LANDING,
            ease: 'easeOut',
          }}
        />
      )}
    </div>
  );
}

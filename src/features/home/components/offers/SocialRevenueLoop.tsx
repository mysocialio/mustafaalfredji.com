import { motion, useReducedMotion } from 'framer-motion';
import type { IconType } from 'react-icons';
import { FaLinkedinIn } from 'react-icons/fa6';
import {
  SiFacebook,
  SiInstagram,
  SiSnapchat,
  SiSubstack,
  SiThreads,
  SiTiktok,
  SiYoutube,
} from 'react-icons/si';

/**
 * The "Turn Social Into Growth" diagram: eight channels ringed around one
 * brass node — attention streaming in from every platform and landing as
 * money. Runs as a quiet loop; every channel takes its turn firing a pulse
 * into the center. Static ring when the visitor prefers reduced motion.
 */

const CHANNELS: { name: string; Icon: IconType }[] = [
  { name: 'TikTok', Icon: SiTiktok },
  { name: 'Instagram', Icon: SiInstagram },
  { name: 'YouTube', Icon: SiYoutube },
  { name: 'LinkedIn', Icon: FaLinkedinIn },
  { name: 'Substack', Icon: SiSubstack },
  { name: 'Snapchat', Icon: SiSnapchat },
  { name: 'Facebook', Icon: SiFacebook },
  { name: 'Threads', Icon: SiThreads },
];

const BOX = 200;
const CENTER = BOX / 2;
const RADIUS = 76;
const CHIP = 32;
const CYCLE = 6.4;
const TRAVEL = 1.05;

export default function SocialRevenueLoop() {
  const reducedMotion = useReducedMotion();

  const spots = CHANNELS.map((channel, i) => {
    const angle = (i / CHANNELS.length) * Math.PI * 2 - Math.PI / 2;
    return {
      ...channel,
      x: Math.cos(angle) * RADIUS,
      y: Math.sin(angle) * RADIUS,
      delay: (i / CHANNELS.length) * CYCLE,
    };
  });

  return (
    <div
      style={{
        position: 'relative',
        width: BOX,
        height: BOX,
        marginInline: 'auto',
      }}
    >
      <svg
        viewBox={`0 0 ${BOX} ${BOX}`}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        {spots.map(spot => (
          <line
            key={spot.name}
            x1={CENTER + spot.x * 0.72}
            y1={CENTER + spot.y * 0.72}
            x2={CENTER + spot.x * 0.3}
            y2={CENTER + spot.y * 0.3}
            stroke="var(--ma-border-subtle)"
            strokeWidth="1"
          />
        ))}
      </svg>

      {spots.map(spot => (
        <motion.span
          key={spot.name}
          title={spot.name}
          style={{
            position: 'absolute',
            left: CENTER + spot.x - CHIP / 2,
            top: CENTER + spot.y - CHIP / 2,
            display: 'grid',
            placeItems: 'center',
            width: CHIP,
            height: CHIP,
            border: '1px solid var(--ma-border)',
            borderRadius: '50%',
            background: 'var(--ma-surface-raised)',
            color: 'var(--ma-graphite-70)',
            boxShadow: 'var(--ma-shadow-xs)',
          }}
          animate={
            reducedMotion
              ? undefined
              : {
                  scale: [1, 1.14, 1],
                  color: [
                    'var(--ma-graphite-70)',
                    'var(--ma-info-strong)',
                    'var(--ma-graphite-70)',
                  ],
                }
          }
          transition={{
            duration: 0.8,
            repeat: Infinity,
            repeatDelay: CYCLE - 0.8,
            delay: spot.delay,
            ease: 'easeInOut',
          }}
        >
          <spot.Icon size={14} />
        </motion.span>
      ))}

      {!reducedMotion &&
        spots.map(spot => (
          <motion.span
            key={`dot-${spot.name}`}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: CENTER - 2.5,
              top: CENTER - 2.5,
              width: 5,
              height: 5,
              borderRadius: '50%',
              background: 'var(--ma-info)',
            }}
            initial={{ x: spot.x * 0.72, y: spot.y * 0.72, opacity: 0 }}
            animate={{
              x: [spot.x * 0.72, spot.x * 0.72, 0],
              y: [spot.y * 0.72, spot.y * 0.72, 0],
              opacity: [0, 0.9, 0],
            }}
            transition={{
              duration: TRAVEL,
              times: [0, 0.12, 1],
              repeat: Infinity,
              repeatDelay: CYCLE - TRAVEL,
              delay: spot.delay + 0.35,
              ease: 'easeIn',
            }}
          />
        ))}

      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: CENTER - 22,
            top: CENTER - 22,
            width: 44,
            height: 44,
            borderRadius: '50%',
            border: '1px solid var(--ma-detail)',
          }}
          animate={{ scale: [0.75, 1.5], opacity: [0.45, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
        />
      )}

      <motion.span
        style={{
          position: 'absolute',
          left: CENTER - 21,
          top: CENTER - 21,
          display: 'grid',
          placeItems: 'center',
          width: 42,
          height: 42,
          borderRadius: '50%',
          background: 'var(--ma-material-brass)',
          color: 'var(--ma-graphite)',
          fontFamily: 'var(--ma-font-mono)',
          fontSize: 17,
          fontWeight: 600,
          boxShadow: 'var(--ma-shadow-sm)',
        }}
        animate={reducedMotion ? undefined : { scale: [1, 1.06, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        $
      </motion.span>
    </div>
  );
}

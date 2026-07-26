import { motion, useReducedMotion } from 'motion/react';

const RINGS = [0, 1, 2];

/**
 * Decorative breathing mark behind the hero.
 *
 * Exists mainly to prove the island path end to end: React and motion hydrate
 * on an otherwise fully static page.
 */
export default function PulseMark() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative grid size-24 place-items-center"
    >
      {RINGS.map((ring) => (
        <motion.span
          key={ring}
          className="absolute inset-0 rounded-full border border-ma-highlight-soft"
          initial={{ opacity: 0.5, scale: 0.55 }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.28, scale: 0.72 }
              : { opacity: [0.5, 0, 0.5], scale: [0.55, 1, 0.55] }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: 6,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  delay: ring * 2,
                }
          }
        />
      ))}
      <span className="size-2.5 rounded-full bg-ma-highlight" />
    </div>
  );
}

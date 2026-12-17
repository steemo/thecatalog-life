/**
 * Seed Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 1: a seed grows into a flower beside a small
 *     note on a stake, picturing the gardener's note from the story.
 *     Nature only (no figures), with motion switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const PETAL_ANGLES = [0, 60, 120, 180, 240, 300];

export default function SeedIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 6 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay },
        };

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="A seed growing into a flower next to a small note on a stake"
    >
      {/* Sun */}
      <g>
        <circle cx="332" cy="56" r="40" fill="#FFE9A8" opacity="0.5" />
        <circle cx="332" cy="56" r="24" fill="#F6C453" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1="332"
            y1="22"
            x2="332"
            y2="14"
            stroke="#F6C453"
            strokeWidth="4"
            strokeLinecap="round"
            transform={`rotate(${45 * i} 332 56)`}
          />
        ))}
      </g>

      {/* Soil */}
      <path d="M0 226 C80 214 160 222 240 218 C310 214 360 220 400 216 L400 280 L0 280 Z" fill="#9A6B45" />
      <path d="M0 240 C90 232 170 240 250 236 C320 232 370 238 400 234 L400 280 L0 280 Z" fill="#82583A" />
      <path d="M0 226 C80 214 160 222 240 218 C310 214 360 220 400 216" stroke="#6FBE86" strokeWidth="6" fill="none" strokeLinecap="round" />

      {/* Seed in the soil */}
      <ellipse cx="200" cy="238" rx="10" ry="6" fill="#C9A06B" />

      {/* Stem draws upward */}
      <motion.path
        d="M200 222 C200 190 196 160 202 124"
        stroke="#3E8F5F"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />

      {/* Leaves */}
      <motion.path
        d="M199 182 C176 182 160 168 158 150 C182 150 198 162 199 182 Z"
        fill="#4FA66F"
        initial={reduce ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 1.2, ease: 'backOut' }}
        style={{ transformOrigin: '199px 182px' }}
      />
      <motion.path
        d="M200 166 C224 166 240 152 242 134 C218 134 202 146 200 166 Z"
        fill="#6FBE86"
        initial={reduce ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 1.4, ease: 'backOut' }}
        style={{ transformOrigin: '200px 166px' }}
      />

      {/* Flower */}
      <motion.g
        initial={reduce ? false : { scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, delay: 1.8, ease: 'backOut' }}
        style={{ transformOrigin: '202px 112px' }}
      >
        {PETAL_ANGLES.map((angle) => (
          <ellipse
            key={angle}
            cx="202"
            cy="92"
            rx="10"
            ry="16"
            fill="#F6A5B8"
            transform={`rotate(${angle} 202 112)`}
          />
        ))}
        <circle cx="202" cy="112" r="10" fill="#F6C453" />
      </motion.g>

      {/* The gardener's note on a stake */}
      <motion.g {...fade(2.4)}>
        <rect x="282" y="176" width="6" height="52" rx="3" fill="#8B5E3C" />
        <rect x="254" y="136" width="62" height="50" rx="8" fill="#FFF8E7" stroke="#E3C98F" strokeWidth="2" />
        <path
          d="M285 160 C281 152 271 156 271 162 C271 168 278 172 285 178 C292 172 299 168 299 162 C299 156 289 152 285 160 Z"
          fill="#E4577A"
          transform="translate(0 -4) scale(1)"
        />
        <line x1="266" y1="176" x2="304" y2="176" stroke="#E3C98F" strokeWidth="2" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}

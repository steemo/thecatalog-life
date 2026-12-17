/**
 * Roots Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 2: a plant with roots in the soil and leaves
 *     reaching toward the sun, picturing the earth side and the light side
 *     of a person. Nature only (no figures), with motion switched off for
 *     reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const ROOTS = [
  'M200 214 C200 236 196 252 190 268',
  'M200 218 C184 232 164 240 142 248',
  'M200 218 C218 232 240 240 262 246',
  'M198 232 C188 244 182 258 170 270',
  'M202 232 C214 246 224 258 236 270',
];

export default function RootsIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="A plant with roots in the soil and leaves reaching toward the sun"
    >
      <defs>
        <radialGradient id="rt-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sun and glow */}
      <circle cx="318" cy="50" r="70" fill="url(#rt-glow)" />
      <circle cx="318" cy="50" r="24" fill="#F6C453" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line
          key={i}
          x1="318"
          y1="16"
          x2="318"
          y2="8"
          stroke="#F6C453"
          strokeWidth="4"
          strokeLinecap="round"
          transform={`rotate(${45 * i} 318 50)`}
        />
      ))}

      {/* Soil */}
      <path d="M0 206 C80 196 160 204 240 200 C310 196 360 202 400 198 L400 280 L0 280 Z" fill="#9A6B45" />
      <path d="M0 232 C90 224 170 232 250 228 C320 224 370 230 400 226 L400 280 L0 280 Z" fill="#82583A" />
      <path d="M0 206 C80 196 160 204 240 200 C310 196 360 202 400 198" stroke="#6FBE86" strokeWidth="6" fill="none" strokeLinecap="round" />

      {/* Roots grow down into the soil */}
      {ROOTS.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="#E8C796"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.1 + i * 0.15, ease: 'easeOut' }}
        />
      ))}

      {/* Stem grows up toward the light */}
      <motion.path
        d="M200 204 C200 172 204 142 214 112 C220 94 232 80 248 70"
        stroke="#3E8F5F"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, delay: 0.9, ease: 'easeInOut' }}
      />

      {/* Leaves reaching up */}
      <motion.path
        d="M203 168 C180 168 164 154 162 136 C186 136 202 148 203 168 Z"
        fill="#4FA66F"
        initial={reduce ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 2.0, ease: 'backOut' }}
        style={{ transformOrigin: '203px 168px' }}
      />
      <motion.path
        d="M208 134 C232 134 248 120 250 102 C226 102 210 114 208 134 Z"
        fill="#6FBE86"
        initial={reduce ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 2.2, ease: 'backOut' }}
        style={{ transformOrigin: '208px 134px' }}
      />
      <motion.path
        d="M246 74 C262 78 276 68 280 52 C264 48 250 58 246 74 Z"
        fill="#86D09B"
        initial={reduce ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 2.4, ease: 'backOut' }}
        style={{ transformOrigin: '246px 74px' }}
      />
    </svg>
  );
}

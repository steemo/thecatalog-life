/**
 * Rug Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 11: a prayer rug with an arch and geometric
 *     pattern under a softly glowing hanging lamp, picturing the quiet place
 *     of prostration. No people are drawn, and motion is switched off for
 *     reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

export default function RugIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="A prayer rug with an arch and geometric pattern under a glowing lamp"
    >
      <defs>
        <linearGradient id="rg-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3C3A78" />
          <stop offset="100%" stopColor="#5B5896" />
        </linearGradient>
        <radialGradient id="rg-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Room */}
      <rect width="400" height="280" fill="url(#rg-wall)" />
      <rect y="206" width="400" height="74" fill="#2F2D63" />

      {/* Lamp light pooling on the rug */}
      <ellipse cx="200" cy="212" rx="150" ry="40" fill="url(#rg-glow)" />

      {/* Hanging lamp */}
      <line x1="200" y1="0" x2="200" y2="40" stroke="#D8C8AB" strokeWidth="3" />
      <motion.g
        animate={reduce ? undefined : { opacity: [0.9, 1, 0.9] }}
        transition={reduce ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="200" cy="64" r="46" fill="url(#rg-glow)" />
        <path d="M184 40 L216 40 L224 70 C224 82 176 82 176 70 Z" fill="#F6C453" />
        <rect x="190" y="34" width="20" height="8" rx="3" fill="#D8C8AB" />
      </motion.g>

      {/* Prayer rug in perspective */}
      <path d="M120 276 L150 150 L250 150 L280 276 Z" fill="#7C2E4E" />
      <path d="M130 270 L157 158 L243 158 L270 270 Z" fill="#9C3E62" />
      <path d="M150 262 L168 172 L232 172 L250 262 Z" fill="#C25A7C" />

      {/* Arch and pattern on the rug */}
      <path d="M176 258 L186 196 C188 184 212 184 214 196 L224 258 Z" fill="#F2E3C6" opacity="0.9" />
      <path d="M194 250 L200 214 L206 250 Z" fill="#7C2E4E" />
      <circle cx="200" cy="188" r="3.5" fill="#F6C453" />
      <g fill="#F6C453" opacity="0.9">
        <path d="M160 214 l6 -8 l6 8 l-6 8 z" />
        <path d="M228 214 l6 -8 l6 8 l-6 8 z" />
      </g>

      {/* Fringe */}
      <g stroke="#F2E3C6" strokeWidth="2" strokeLinecap="round">
        <line x1="132" y1="276" x2="128" y2="280" />
        <line x1="150" y1="276" x2="148" y2="280" />
        <line x1="168" y1="276" x2="167" y2="280" />
        <line x1="232" y1="276" x2="233" y2="280" />
        <line x1="250" y1="276" x2="252" y2="280" />
        <line x1="268" y1="276" x2="272" y2="280" />
      </g>
    </svg>
  );
}

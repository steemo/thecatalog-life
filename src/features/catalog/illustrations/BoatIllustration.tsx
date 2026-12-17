/**
 * Boat Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 7: a small boat with a glowing lantern drifting
 *     on calm water at dusk, picturing rest and trust on a night journey.
 *     No people are drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const RIPPLES: Array<{ x: number; y: number; w: number }> = [
  { x: 30, y: 214, w: 90 },
  { x: 250, y: 222, w: 110 },
  { x: 90, y: 238, w: 120 },
  { x: 270, y: 250, w: 100 },
  { x: 20, y: 262, w: 80 },
];

export default function BoatIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="A small boat with a glowing lantern on calm water at dusk"
    >
      <defs>
        <linearGradient id="bt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8C86C9" />
          <stop offset="55%" stopColor="#F2B8B0" />
          <stop offset="100%" stopColor="#FCE2B8" />
        </linearGradient>
        <linearGradient id="bt-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7E94C9" />
          <stop offset="100%" stopColor="#4C5FA0" />
        </linearGradient>
        <radialGradient id="bt-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dusk sky, moon and stars */}
      <rect width="400" height="200" fill="url(#bt-sky)" />
      <circle cx="320" cy="64" r="22" fill="#FFF4D6" />
      <circle cx="312" cy="58" r="22" fill="#A59ED6" opacity="0.55" />
      <g fill="#FFFFFF" opacity="0.85">
        <circle cx="70" cy="40" r="2" />
        <circle cx="140" cy="62" r="1.6" />
        <circle cx="220" cy="34" r="2" />
        <circle cx="52" cy="92" r="1.4" />
      </g>

      {/* Far shore */}
      <path d="M0 188 C60 176 120 184 180 188 C250 192 320 178 400 186 L400 210 L0 210 Z" fill="#6A6FA8" />

      {/* Calm water */}
      <rect y="200" width="400" height="80" fill="url(#bt-water)" />
      {RIPPLES.map((r, i) => (
        <motion.line
          key={i}
          x1={r.x}
          y1={r.y}
          x2={r.x + r.w}
          y2={r.y}
          stroke="#FFFFFF"
          strokeOpacity="0.25"
          strokeWidth="3"
          strokeLinecap="round"
          animate={reduce ? undefined : { x: [0, 8, 0] }}
          transition={reduce ? undefined : { duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Boat gently bobbing */}
      <motion.g
        animate={reduce ? undefined : { y: [0, -4, 0], rotate: [-1, 1, -1] }}
        transition={reduce ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '200px 214px' }}
      >
        {/* Lantern glow */}
        <circle cx="262" cy="176" r="42" fill="url(#bt-glow)" />

        {/* Mast and sail */}
        <line x1="200" y1="214" x2="200" y2="128" stroke="#6B4A2E" strokeWidth="4" strokeLinecap="round" />
        <path d="M204 134 C236 150 246 184 246 206 L204 206 Z" fill="#FFF4D6" />
        <path d="M196 140 C176 156 168 184 168 206 L196 206 Z" fill="#F6E1B8" />

        {/* Hull */}
        <path d="M148 212 L252 212 C246 232 228 240 200 240 C172 240 154 232 148 212 Z" fill="#8B5E3C" />
        <rect x="148" y="208" width="104" height="6" rx="3" fill="#6B4A2E" />

        {/* Lantern on the bow */}
        <line x1="256" y1="212" x2="262" y2="190" stroke="#6B4A2E" strokeWidth="3" strokeLinecap="round" />
        <rect x="256" y="170" width="14" height="18" rx="4" fill="#F6C453" />
        <rect x="258" y="166" width="10" height="4" rx="2" fill="#6B4A2E" />
      </motion.g>

      {/* Reflection of the lantern */}
      <ellipse cx="262" cy="248" rx="16" ry="5" fill="#FFE9A8" opacity="0.4" />
    </svg>
  );
}

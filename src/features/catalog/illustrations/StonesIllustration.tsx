/**
 * Stones Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 30: stepping stones crossing a calm stream
 *     towards a bright horizon, picturing small steady steps on a long
 *     path. No people are drawn, and motion is switched off for
 *     reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const STONES: Array<[number, number, number, number]> = [
  [96, 236, 38, 12], [162, 220, 34, 11], [224, 206, 30, 10], [276, 194, 26, 9], [320, 184, 22, 8],
];

export default function StonesIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="Stepping stones crossing a calm stream towards a bright horizon">
      <defs>
        <linearGradient id="sn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F9C99A" />
          <stop offset="100%" stopColor="#FFF4DC" />
        </linearGradient>
        <linearGradient id="sn-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ED8EC" />
          <stop offset="100%" stopColor="#62B4D3" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#sn-sky)" />
      <motion.circle
        cx="330"
        cy="120"
        r="40"
        fill="#F6B25B"
        initial={false}
        animate={reduce ? undefined : { opacity: [0.85, 1, 0.85] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="330" cy="120" r="64" fill="#FFE9A8" opacity="0.4" />
      {/* Far bank and stream */}
      <path d="M0 150 C90 132 190 148 290 140 C350 136 380 146 400 142 L400 280 L0 280 Z" fill="#B5DDA0" />
      <path d="M0 176 C100 160 220 176 320 166 C360 163 385 168 400 166 L400 280 L0 280 Z" fill="url(#sn-water)" />
      <path d="M0 258 C100 244 220 262 330 252 C365 249 388 254 400 252 L400 280 L0 280 Z" fill="#9CCB86" />
      {/* Stepping stones leading into the distance */}
      {STONES.map(([x, y, rx, ry], i) => (
        <motion.ellipse
          key={i}
          cx={x}
          cy={y}
          rx={rx}
          ry={ry}
          fill="#C9BBA6"
          stroke="#A99A82"
          strokeWidth="2"
          initial={false}
          animate={reduce ? undefined : { opacity: [0.9, 1, 0.9] }}
          transition={reduce ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        />
      ))}
      {/* Reeds */}
      {[34, 48, 358, 372].map((x, i) => (
        <path key={x} d={`M${x} 262 C${x + 3} 236 ${x - 3} 216 ${x + 2} ${202 + (i % 2) * 12}`} stroke="#4B8F5B" strokeWidth="4" strokeLinecap="round" fill="none" />
      ))}
    </svg>
  );
}

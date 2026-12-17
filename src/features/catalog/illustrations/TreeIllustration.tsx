/**
 * Tree Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 16: a bare tree with new buds, picturing rest
 *     before growth. No people are drawn, and motion is switched off for
 *     reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const BUDS: Array<[number, number]> = [
  [150, 96], [196, 66], [246, 58], [292, 82], [318, 120], [118, 140], [226, 104], [270, 124],
];

export default function TreeIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A bare tree in early spring with small green buds on its branches">
      <defs>
        <linearGradient id="tr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9ECF5" />
          <stop offset="100%" stopColor="#FFF4DC" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#tr-sky)" />
      <circle cx="68" cy="62" r="26" fill="#FFE9A8" opacity="0.85" />
      {/* Ground */}
      <path d="M0 220 C90 204 170 214 250 210 C320 206 370 212 400 208 L400 280 L0 280 Z" fill="#B9DDA0" />
      <path d="M0 246 C100 232 200 244 300 238 C350 235 380 240 400 238 L400 280 L0 280 Z" fill="#9CCB86" />
      {/* Trunk and branches */}
      <g stroke="#7A5334" strokeLinecap="round" fill="none">
        <path d="M204 222 C206 190 200 160 204 134" strokeWidth="14" />
        <path d="M204 150 C180 130 160 116 150 98" strokeWidth="7" />
        <path d="M204 140 C204 112 200 88 196 68" strokeWidth="6" />
        <path d="M206 136 C230 116 244 90 246 60" strokeWidth="6" />
        <path d="M208 150 C240 140 276 128 292 84" strokeWidth="6" />
        <path d="M206 168 C250 160 296 150 318 122" strokeWidth="5" />
        <path d="M200 164 C170 160 140 152 118 142" strokeWidth="5" />
        <path d="M222 124 L226 106" strokeWidth="3" />
        <path d="M262 132 L270 126" strokeWidth="3" />
      </g>
      {/* Buds */}
      {BUDS.map(([x, y], i) => (
        <motion.ellipse
          key={i}
          cx={x}
          cy={y}
          rx="6"
          ry="9"
          fill="#7CC27E"
          initial={false}
          animate={reduce ? undefined : { scale: [0.9, 1.12, 0.9] }}
          transition={reduce ? undefined : { duration: 4 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      ))}
    </svg>
  );
}

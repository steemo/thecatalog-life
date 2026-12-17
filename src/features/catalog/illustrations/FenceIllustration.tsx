/**
 * Fence Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 23: a low wooden fence and open gate around a
 *     flowering garden, picturing boundaries as care rather than a cage.
 *     No people are drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const FLOWERS: Array<[number, number, string]> = [
  [60, 150, '#F29EB5'], [110, 160, '#F6C95B'], [170, 146, '#B9A6E0'], [214, 158, '#F29EB5'],
  [262, 148, '#F6C95B'], [320, 160, '#B9A6E0'], [364, 150, '#F29EB5'],
];

export default function FenceIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A garden full of flowers behind a low wooden fence with an open gate">
      <defs>
        <linearGradient id="fn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D5ECF4" />
          <stop offset="100%" stopColor="#FFF4DC" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#fn-sky)" />
      <motion.circle
        cx="330"
        cy="60"
        r="28"
        fill="#FFE9A8"
        initial={false}
        animate={reduce ? undefined : { opacity: [0.8, 1, 0.8] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Garden ground */}
      <path d="M0 170 C100 150 220 168 320 156 C360 152 385 158 400 156 L400 280 L0 280 Z" fill="#B5DDA0" />
      <path d="M0 226 C110 210 230 228 330 218 C365 214 388 220 400 218 L400 280 L0 280 Z" fill="#9CCB86" />
      {/* Flowers inside the garden */}
      {FLOWERS.map(([x, y, c], i) => (
        <g key={i}>
          <path d={`M${x} ${y} L${x} ${y + 30}`} stroke="#4B8F5B" strokeWidth="3" strokeLinecap="round" />
          <motion.circle
            cx={x}
            cy={y}
            r="9"
            fill={c}
            initial={false}
            animate={reduce ? undefined : { y: [0, -2, 0] }}
            transition={reduce ? undefined : { duration: 4 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
          />
          <circle cx={x} cy={y} r="3.5" fill="#FFF3C4" />
        </g>
      ))}
      {/* Fence rail and posts, with a gap for the open gate */}
      <g fill="#C79A66" stroke="#9C7249" strokeWidth="2">
        {[40, 72, 104, 136, 264, 296, 328, 360].map((x) => (
          <rect key={x} x={x} y="176" width="14" height="58" rx="3" />
        ))}
        <rect x="30" y="190" width="120" height="8" rx="3" />
        <rect x="30" y="212" width="120" height="8" rx="3" />
        <rect x="252" y="190" width="130" height="8" rx="3" />
        <rect x="252" y="212" width="130" height="8" rx="3" />
      </g>
      {/* Open gate leaf */}
      <g fill="#D8AE78" stroke="#9C7249" strokeWidth="2">
        <path d="M160 182 L196 170 L196 232 L160 234 Z" />
      </g>
      <path d="M166 192 L192 184 M166 214 L192 210" stroke="#9C7249" strokeWidth="3" />
    </svg>
  );
}

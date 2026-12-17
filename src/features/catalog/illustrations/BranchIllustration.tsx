/**
 * Branch Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 3: a small bird resting on a strong branch at
 *     dusk, picturing safety and being cared for. Nature only (no people),
 *     with motion switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const LEAVES: Array<{ x: number; y: number; rot: number; fill: string }> = [
  { x: 70, y: 158, rot: -50, fill: '#6FBE86' },
  { x: 108, y: 156, rot: 40, fill: '#4FA66F' },
  { x: 150, y: 160, rot: -40, fill: '#86D09B' },
  { x: 300, y: 140, rot: 45, fill: '#4FA66F' },
  { x: 340, y: 124, rot: -35, fill: '#6FBE86' },
  { x: 376, y: 108, rot: 40, fill: '#86D09B' },
];

export default function BranchIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="A small bird resting on a strong branch at dusk"
    >
      <defs>
        <linearGradient id="br-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE4B8" />
          <stop offset="100%" stopColor="#F7C9C0" />
        </linearGradient>
      </defs>

      {/* Dusk sky and low sun */}
      <rect width="400" height="280" fill="url(#br-sky)" />
      <circle cx="96" cy="214" r="58" fill="#F6C453" opacity="0.85" />
      <circle cx="96" cy="214" r="84" fill="#FFE9A8" opacity="0.3" />

      {/* Distant hills */}
      <path d="M0 232 C70 200 140 214 210 226 C280 238 340 206 400 220 L400 280 L0 280 Z" fill="#CDB8E6" />
      <path d="M0 256 C90 238 170 254 250 252 C320 250 370 240 400 244 L400 280 L0 280 Z" fill="#A58FCB" />

      {/* Strong branch grows across */}
      <motion.path
        d="M-10 172 C80 160 160 168 240 152 C300 140 350 122 410 100"
        stroke="#7A5232"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />

      {/* Leaves */}
      {LEAVES.map((l, i) => (
        <motion.ellipse
          key={`${l.x}-${l.y}`}
          cx={l.x}
          cy={l.y - 14}
          rx="9"
          ry="16"
          fill={l.fill}
          transform={`rotate(${l.rot} ${l.x} ${l.y})`}
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 1.0 + i * 0.12, ease: 'backOut' }}
          style={{ transformOrigin: `${l.x}px ${l.y}px` }}
        />
      ))}

      {/* The bird: gentle bob once it has landed */}
      <motion.g
        initial={reduce ? false : { opacity: 0, y: -14 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -3, 0] }}
        transition={
          reduce
            ? undefined
            : {
                opacity: { duration: 0.6, delay: 1.8 },
                y: { duration: 3.4, delay: 2.4, repeat: Infinity, ease: 'easeInOut' },
              }
        }
      >
        {/* Tail */}
        <path d="M200 142 L172 150 L176 138 L170 130 Z" fill="#D9803D" />
        {/* Legs */}
        <line x1="222" y1="150" x2="222" y2="158" stroke="#7A5232" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="232" y1="150" x2="232" y2="157" stroke="#7A5232" strokeWidth="2.5" strokeLinecap="round" />
        {/* Body */}
        <ellipse cx="220" cy="130" rx="26" ry="22" fill="#F2A65A" />
        <ellipse cx="222" cy="140" rx="16" ry="11" fill="#FBE0B7" />
        {/* Wing */}
        <path d="M200 126 C210 114 232 118 238 134 C226 142 208 140 200 126 Z" fill="#D9803D" />
        {/* Head */}
        <circle cx="244" cy="110" r="14" fill="#F2A65A" />
        {/* Beak */}
        <path d="M256 108 L268 112 L256 116 Z" fill="#E4577A" />
        {/* Eye */}
        <circle cx="249" cy="107" r="2.4" fill="#2B2B2B" />
      </motion.g>
    </svg>
  );
}

/**
 * Pillars Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 4: a simple domed home held up by five pillars in five
 *     soft colours under a sunrise, picturing five parts of life each given
 *     their own support. No people, with motion switched off for
 *     reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const PILLARS: Array<{ x: number; fill: string }> = [
  { x: 74, fill: '#F29CB0' },
  { x: 134, fill: '#F6C453' },
  { x: 194, fill: '#6FBE86' },
  { x: 254, fill: '#6FB7C9' },
  { x: 314, fill: '#B49BE0' },
];

const TOP = 110;
const BASE = 222;

export default function PillarsIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="A home held up by five colourful pillars under a rising sun"
    >
      <defs>
        <linearGradient id="pl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF1CC" />
          <stop offset="100%" stopColor="#FBD9C4" />
        </linearGradient>
      </defs>

      {/* Sky and rising sun */}
      <rect width="400" height="280" fill="url(#pl-sky)" />
      <circle cx="200" cy="96" r="78" fill="#FFE9A8" opacity="0.55" />
      <circle cx="200" cy="96" r="48" fill="#F6C453" />

      {/* Ground */}
      <path d="M0 232 C90 224 170 232 250 228 C320 224 370 230 400 226 L400 280 L0 280 Z" fill="#86C595" />
      <path d="M0 252 C100 246 180 254 260 250 C330 246 372 252 400 248 L400 280 L0 280 Z" fill="#5BAA7A" />

      {/* Steps */}
      <rect x="40" y="222" width="320" height="10" rx="3" fill="#E9DCC6" />
      <rect x="30" y="232" width="340" height="10" rx="3" fill="#D8C8AB" />

      {/* Pillars rise from the base */}
      {PILLARS.map((p, i) => (
        <motion.g
          key={p.x}
          initial={reduce ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.7, delay: 0.2 + i * 0.2, ease: 'easeOut' }}
          style={{ transformOrigin: `${p.x}px ${BASE}px` }}
        >
          <rect x={p.x - 13} y={TOP} width="26" height={BASE - TOP} rx="5" fill={p.fill} />
          <rect x={p.x - 18} y={TOP - 6} width="36" height="10" rx="4" fill={p.fill} />
          <rect x={p.x - 18} y={BASE - 6} width="36" height="10" rx="4" fill={p.fill} />
          <rect x={p.x - 5} y={TOP + 8} width="4" height={BASE - TOP - 18} rx="2" fill="#FFFFFF" opacity="0.35" />
        </motion.g>
      ))}

      {/* Roof */}
      <motion.g
        initial={reduce ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.3 }}
      >
        <rect x="44" y="96" width="312" height="14" rx="5" fill="#D8C8AB" />
        <path d="M104 98 C104 36 296 36 296 98 Z" fill="#F2E3C6" stroke="#D8C8AB" strokeWidth="4" strokeLinejoin="round" />
        <line x1="200" y1="46" x2="200" y2="32" stroke="#D8C8AB" strokeWidth="4" strokeLinecap="round" />
        <path d="M204 18 A9 9 0 0 0 204 36 A14 14 0 0 1 204 18 Z" fill="#F6C453" />
      </motion.g>
    </svg>
  );
}

/**
 * Book Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 12: an open book with a beam of light rising
 *     into a starry sky, picturing a conversation that is answered.
 *     No people are drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const STARS: Array<{ x: number; y: number; r: number; delay: number }> = [
  { x: 60, y: 50, r: 2.4, delay: 0 },
  { x: 120, y: 90, r: 1.8, delay: 0.7 },
  { x: 300, y: 56, r: 2.6, delay: 1.2 },
  { x: 350, y: 110, r: 1.8, delay: 0.3 },
  { x: 250, y: 30, r: 2, delay: 1.7 },
  { x: 90, y: 140, r: 1.6, delay: 2.1 },
];

export default function BookIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="An open book with a beam of light rising into a starry sky"
    >
      <defs>
        <linearGradient id="bk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2F2D63" />
          <stop offset="100%" stopColor="#6D69AE" />
        </linearGradient>
        <linearGradient id="bk-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFE9A8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="400" height="280" fill="url(#bk-sky)" />

      {/* Twinkling stars */}
      {STARS.map((s) => (
        <motion.circle
          key={`${s.x}-${s.y}`}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#FFFFFF"
          animate={reduce ? undefined : { opacity: [0.35, 1, 0.35] }}
          transition={reduce ? undefined : { duration: 3.4, repeat: Infinity, delay: s.delay }}
        />
      ))}

      {/* Beam of light rising from the book */}
      <motion.path
        d="M150 200 L108 0 L292 0 L250 200 Z"
        fill="url(#bk-beam)"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.3 }}
      />

      {/* Table */}
      <rect y="232" width="400" height="48" fill="#241F4F" />

      {/* Open book */}
      <path d="M200 208 C170 192 120 190 84 200 L84 246 C120 236 170 238 200 254 Z" fill="#F6E9CC" />
      <path d="M200 208 C230 192 280 190 316 200 L316 246 C280 236 230 238 200 254 Z" fill="#FFF4DA" />
      <path d="M84 246 C120 236 170 238 200 254 L200 260 C168 244 120 244 84 254 Z" fill="#C9B084" />
      <path d="M316 246 C280 236 230 238 200 254 L200 260 C232 244 280 244 316 254 Z" fill="#D8C8AB" />
      <g stroke="#C9B084" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M100 212 C130 206 162 210 184 220" />
        <path d="M100 224 C130 218 162 222 184 232" />
        <path d="M216 220 C238 210 270 206 300 212" />
        <path d="M216 232 C238 222 270 218 300 224" />
      </g>
    </svg>
  );
}

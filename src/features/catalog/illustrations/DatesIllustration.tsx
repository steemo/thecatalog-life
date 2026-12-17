/**
 * Dates Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 15: a bowl of dates and a glass of water at sunset,
 *     picturing the calm of breaking a fast. No people are drawn, and
 *     motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

function DateFruit({ x, y, rot }: { x: number; y: number; rot: number }) {
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <ellipse cx={x} cy={y} rx="15" ry="9" fill="#7A4A2A" />
      <ellipse cx={x - 4} cy={y - 3} rx="6" ry="2.5" fill="#A8704A" opacity="0.7" />
    </g>
  );
}

export default function DatesIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A bowl of dates and a glass of water on a table, with the sun setting behind them">
      <defs>
        <linearGradient id="dt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F9B98A" />
          <stop offset="100%" stopColor="#FFF1CC" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#dt-sky)" />
      <motion.circle
        cx="200"
        cy="150"
        r="70"
        fill="#F6A04D"
        initial={false}
        animate={reduce ? undefined : { opacity: [0.85, 1, 0.85] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="200" cy="150" r="104" fill="#FFE9A8" opacity="0.35" />
      {/* Table */}
      <rect x="0" y="212" width="400" height="68" fill="#C99A68" />
      <rect x="0" y="212" width="400" height="8" fill="#B58655" />
      {/* Bowl */}
      <path d="M96 196 C96 232 124 244 160 244 C196 244 224 232 224 196 Z" fill="#E7C27D" stroke="#B88A3E" strokeWidth="3" />
      <rect x="90" y="190" width="140" height="10" rx="5" fill="#D4A95B" />
      {/* Dates */}
      <DateFruit x={120} y={186} rot={-15} />
      <DateFruit x={148} y={180} rot={10} />
      <DateFruit x={176} y={184} rot={-8} />
      <DateFruit x={202} y={187} rot={18} />
      <DateFruit x={134} y={172} rot={25} />
      <DateFruit x={164} y={170} rot={-20} />
      <DateFruit x={190} y={173} rot={5} />
      {/* Glass of water */}
      <path d="M268 160 L324 160 L316 238 L276 238 Z" fill="#CDEBF5" fillOpacity="0.7" stroke="#8FB8C8" strokeWidth="3" strokeLinejoin="round" />
      <path d="M271 184 L321 184 L316 238 L276 238 Z" fill="#8FD0E6" opacity="0.8" />
      <path d="M278 168 L282 232" stroke="#FFFFFF" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
    </svg>
  );
}

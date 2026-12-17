/**
 * Pond Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 13: a still pond with floating leaves and soft ripples,
 *     picturing a calm, present heart. No people are drawn, and
 *     motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

function Leaf({ x, y, rot, delay, reduce }: { x: number; y: number; rot: number; delay: number; reduce: boolean | null }) {
  return (
    <motion.g
      initial={false}
      animate={reduce ? undefined : { x: [0, 6, 0, -4, 0], y: [0, 2, 0, 1, 0] }}
      transition={reduce ? undefined : { duration: 9, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <ellipse cx={x} cy={y} rx="20" ry="8" fill="#5FAE72" transform={`rotate(${rot} ${x} ${y})`} />
      <path d={`M${x - 16} ${y} L${x + 16} ${y}`} stroke="#3F8F58" strokeWidth="1.5" transform={`rotate(${rot} ${x} ${y})`} />
    </motion.g>
  );
}

export default function PondIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A still pond with a few leaves floating on it and soft ripples">
      <defs>
        <linearGradient id="pd-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CFE8F2" />
          <stop offset="100%" stopColor="#FFF4DC" />
        </linearGradient>
        <linearGradient id="pd-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8FD0E6" />
          <stop offset="100%" stopColor="#5BA9C9" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#pd-sky)" />
      <circle cx="310" cy="70" r="30" fill="#FFE9A8" opacity="0.8" />
      {/* Far bank */}
      <path d="M0 140 C80 118 160 132 240 124 C320 116 360 130 400 126 L400 280 L0 280 Z" fill="#A7D3A0" />
      {/* Pond */}
      <ellipse cx="200" cy="205" rx="180" ry="62" fill="url(#pd-water)" />
      <ellipse cx="220" cy="190" rx="80" ry="10" fill="#FFFFFF" opacity="0.25" />
      {/* Ripples */}
      {[0, 1, 2].map((i) =>
        reduce ? (
          <ellipse key={i} cx="200" cy="212" rx={30 + i * 22} ry={8 + i * 5} fill="none" stroke="#FFFFFF" strokeWidth="2" opacity={0.5 - i * 0.15} />
        ) : (
          <motion.ellipse
            key={i}
            cx="200"
            cy="212"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            initial={{ rx: 20, ry: 5, opacity: 0.7 }}
            animate={{ rx: 80, ry: 18, opacity: 0 }}
            transition={{ duration: 5, repeat: Infinity, delay: i * 1.6, ease: 'easeOut' }}
          />
        )
      )}
      <Leaf x={130} y={200} rot={-12} delay={0} reduce={reduce} />
      <Leaf x={280} y={222} rot={10} delay={2} reduce={reduce} />
      <Leaf x={230} y={180} rot={-5} delay={4} reduce={reduce} />
      {/* Reeds */}
      {[22, 34, 46, 360, 372].map((x, i) => (
        <path key={x} d={`M${x} 232 C${x + 4} 200 ${x - 2} 170 ${x + 2} ${150 + (i % 2) * 14}`} stroke="#4B8F5B" strokeWidth="4" strokeLinecap="round" fill="none" />
      ))}
    </svg>
  );
}

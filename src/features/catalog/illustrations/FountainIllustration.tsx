/**
 * Fountain Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 8: a quiet courtyard fountain beneath an arch,
 *     with water drops catching the light, picturing the calm pause of wudu.
 *     No people are drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const DROPS: Array<{ x: number; delay: number }> = [
  { x: 188, delay: 0 },
  { x: 200, delay: 0.5 },
  { x: 212, delay: 1.0 },
  { x: 194, delay: 1.5 },
  { x: 206, delay: 2.0 },
];

export default function FountainIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="A quiet courtyard fountain beneath an arch"
    >
      <defs>
        <linearGradient id="fn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BFE3F5" />
          <stop offset="100%" stopColor="#FFF4DA" />
        </linearGradient>
        <linearGradient id="fn-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8FD0E6" />
          <stop offset="100%" stopColor="#5BA9C9" />
        </linearGradient>
      </defs>

      {/* Courtyard wall */}
      <rect width="400" height="280" fill="#F2E3C6" />

      {/* Arch opening showing the sky */}
      <path d="M96 232 L96 120 C96 56 140 28 200 28 C260 28 304 56 304 120 L304 232 Z" fill="url(#fn-sky)" stroke="#D8C8AB" strokeWidth="8" />
      <circle cx="252" cy="92" r="20" fill="#F6C453" opacity="0.9" />

      {/* Leafy tree seen through the arch */}
      <rect x="128" y="168" width="6" height="64" rx="3" fill="#7A5232" />
      <circle cx="131" cy="150" r="26" fill="#6FBE86" />
      <circle cx="148" cy="164" r="18" fill="#4FA66F" />

      {/* Tiled floor */}
      <rect y="232" width="400" height="48" fill="#E3CFA8" />
      <g stroke="#D1BB8E" strokeWidth="2">
        <line x1="0" y1="256" x2="400" y2="256" />
        <line x1="80" y1="232" x2="40" y2="280" />
        <line x1="180" y1="232" x2="170" y2="280" />
        <line x1="280" y1="232" x2="300" y2="280" />
        <line x1="360" y1="232" x2="400" y2="280" />
      </g>

      {/* Fountain basin and column */}
      <ellipse cx="200" cy="244" rx="74" ry="14" fill="#C9B084" />
      <ellipse cx="200" cy="240" rx="66" ry="11" fill="url(#fn-water)" />
      <rect x="194" y="176" width="12" height="64" rx="4" fill="#C9B084" />
      <ellipse cx="200" cy="176" rx="26" ry="7" fill="#C9B084" />
      <ellipse cx="200" cy="174" rx="22" ry="5" fill="url(#fn-water)" />

      {/* Falling drops */}
      {DROPS.map((d) => (
        <motion.path
          key={d.x}
          d={`M${d.x} 140 C${d.x - 4} 148 ${d.x - 4} 154 ${d.x} 154 C${d.x + 4} 154 ${d.x + 4} 148 ${d.x} 140 Z`}
          fill="#8FD0E6"
          initial={reduce ? false : { opacity: 0, y: 0 }}
          animate={reduce ? { opacity: 1 } : { opacity: [0, 1, 0], y: [0, 24, 32] }}
          transition={reduce ? undefined : { duration: 2.4, delay: d.delay, repeat: Infinity, ease: 'easeIn' }}
        />
      ))}
      <path d="M200 176 C200 164 200 154 200 146" stroke="#8FD0E6" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

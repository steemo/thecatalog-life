/**
 * Night Sky Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 21: a calm night sky with a crescent moon and
 *     many stars above quiet hills, picturing Laylat al-Qadr as a night of
 *     peace. No people are drawn, and motion is switched off for
 *     reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const STARS: Array<[number, number, number]> = [
  [50, 50, 2.5], [110, 90, 2], [160, 40, 3], [230, 80, 2], [290, 46, 2.5], [350, 96, 2],
  [80, 140, 2], [330, 150, 2.5], [250, 130, 2], [140, 130, 1.8], [370, 40, 2], [30, 100, 1.8],
];

export default function NightSkyIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A calm night sky full of stars with a crescent moon above quiet hills">
      <defs>
        <linearGradient id="ns-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1F2A5C" />
          <stop offset="100%" stopColor="#4A4F94" />
        </linearGradient>
        <mask id="ns-crescent">
          <rect width="400" height="280" fill="#FFFFFF" />
          <circle cx="218" cy="92" r="36" fill="#000000" />
        </mask>
      </defs>
      <rect width="400" height="280" fill="url(#ns-sky)" />
      {STARS.map(([x, y, r], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill="#FFF6D6"
          initial={false}
          animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
          transition={reduce ? undefined : { duration: 3 + (i % 4), repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
        />
      ))}
      {/* Crescent moon */}
      <circle cx="200" cy="100" r="64" fill="#FFE9A8" opacity="0.12" />
      <circle cx="200" cy="100" r="40" fill="#FFE9A8" mask="url(#ns-crescent)" />
      {/* Hills */}
      <path d="M0 210 C80 180 160 200 240 190 C320 180 370 196 400 190 L400 280 L0 280 Z" fill="#2E3A74" />
      <path d="M0 240 C100 218 200 238 300 228 C350 223 380 232 400 230 L400 280 L0 280 Z" fill="#232D5E" />
    </svg>
  );
}

/**
 * Rainbow Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 27: clouds clearing over green hills with a soft
 *     rainbow, picturing ease following hardship. No people are drawn, and
 *     motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const BANDS = ['#F29E9E', '#F6C177', '#F5E08A', '#9ED6A5', '#8FC4E6', '#B5A6E0'];

export default function RainbowIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A soft rainbow arching over green hills as grey clouds clear and the sun comes out">
      <defs>
        <linearGradient id="rb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B9CDE0" />
          <stop offset="100%" stopColor="#FFF3DA" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#rb-sky)" />
      {/* Rainbow bands */}
      <motion.g
        initial={false}
        animate={reduce ? undefined : { opacity: [0.85, 1, 0.85] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {BANDS.map((c, i) => (
          <path key={c} d={`M${60 + i * 10} 220 A${140 - i * 10} ${140 - i * 10} 0 0 1 ${340 - i * 10} 220`} stroke={c} strokeWidth="11" fill="none" />
        ))}
      </motion.g>
      {/* Sun peeking out */}
      <circle cx="326" cy="70" r="26" fill="#FFE08A" />
      <circle cx="326" cy="70" r="44" fill="#FFE9A8" opacity="0.4" />
      {/* Clouds drifting away */}
      <motion.g
        initial={false}
        animate={reduce ? undefined : { x: [0, -10, 0] }}
        transition={reduce ? undefined : { duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ellipse cx="86" cy="60" rx="46" ry="18" fill="#9BA8B8" />
        <ellipse cx="116" cy="48" rx="34" ry="18" fill="#A9B5C4" />
        <ellipse cx="60" cy="52" rx="28" ry="14" fill="#A9B5C4" />
      </motion.g>
      {/* Hills */}
      <path d="M0 216 C80 190 160 214 240 204 C320 194 370 208 400 202 L400 280 L0 280 Z" fill="#A9D79A" />
      <path d="M0 250 C100 232 210 252 310 244 C355 240 385 246 400 244 L400 280 L0 280 Z" fill="#8FC585" />
    </svg>
  );
}

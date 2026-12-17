/**
 * Door Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 28: an open wooden door with warm morning light
 *     spilling across a path, picturing that the way back is always open.
 *     No people are drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

export default function DoorIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="An open wooden door with warm morning light spilling through it onto a path">
      <defs>
        <linearGradient id="dr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CFE4F2" />
          <stop offset="100%" stopColor="#FFF1D4" />
        </linearGradient>
        <linearGradient id="dr-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE9A8" />
          <stop offset="100%" stopColor="#FFC766" />
        </linearGradient>
        <linearGradient id="dr-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#FFE9A8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#dr-sky)" />
      <path d="M0 216 C100 198 220 214 320 206 C360 203 385 208 400 206 L400 280 L0 280 Z" fill="#B5DDA0" />
      {/* Wall and doorway */}
      <rect x="110" y="40" width="180" height="200" rx="6" fill="#E9D6B8" />
      <rect x="138" y="62" width="124" height="178" rx="60" ry="60" fill="url(#dr-light)" />
      {/* Light spilling onto the path */}
      <motion.path
        d="M150 240 L250 240 L330 280 L70 280 Z"
        fill="url(#dr-beam)"
        initial={false}
        animate={reduce ? undefined : { opacity: [0.7, 1, 0.7] }}
        transition={reduce ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Open door leaf */}
      <path d="M138 78 L108 90 L108 240 L138 240 Z" fill="#A9774A" stroke="#7E5532" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="116" cy="170" r="3" fill="#E8C35A" />
      <rect x="110" y="238" width="180" height="8" fill="#C9AE86" />
    </svg>
  );
}

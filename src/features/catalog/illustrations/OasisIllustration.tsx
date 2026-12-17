/**
 * Oasis Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 9: a palm oasis with a still pool at sunset,
 *     picturing a rest stop on a long journey. No people are drawn, and
 *     motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

function Palm({ x, y, scale = 1, lean = 0 }: { x: number; y: number; scale?: number; lean?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={`M0 0 C${lean} -30 ${lean * 1.4} -62 ${lean * 1.2} -88`} stroke="#8B5E3C" strokeWidth="7" strokeLinecap="round" fill="none" />
      {[-70, -35, 0, 35, 70].map((a) => (
        <path
          key={a}
          d="M0 0 C16 -14 36 -12 48 4 C34 -4 16 -2 0 0 Z"
          fill="#4FA66F"
          transform={`translate(${lean * 1.2} -88) rotate(${a - 90})`}
        />
      ))}
    </g>
  );
}

export default function OasisIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="A palm oasis with a still pool at sunset"
    >
      <defs>
        <linearGradient id="os-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F9B98A" />
          <stop offset="60%" stopColor="#FCD9A8" />
          <stop offset="100%" stopColor="#FFF1CC" />
        </linearGradient>
        <linearGradient id="os-pool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8FD0E6" />
          <stop offset="100%" stopColor="#5BA9C9" />
        </linearGradient>
      </defs>

      <rect width="400" height="280" fill="url(#os-sky)" />

      {/* Setting sun */}
      <motion.circle
        cx="300"
        cy="150"
        r="44"
        fill="#F6A04D"
        animate={reduce ? undefined : { opacity: [0.9, 1, 0.9] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="300" cy="150" r="70" fill="#FFE9A8" opacity="0.4" />

      {/* Dunes */}
      <path d="M0 190 C70 160 150 176 220 192 C290 208 350 176 400 188 L400 280 L0 280 Z" fill="#F0C98D" />
      <path d="M0 226 C90 204 180 224 260 226 C330 228 370 214 400 218 L400 280 L0 280 Z" fill="#E3B471" />

      {/* Still pool with a reflection */}
      <ellipse cx="170" cy="236" rx="92" ry="20" fill="url(#os-pool)" />
      <ellipse cx="176" cy="234" rx="40" ry="6" fill="#FFFFFF" opacity="0.3" />

      {/* Palms */}
      <Palm x={92} y={232} scale={1} lean={-10} />
      <Palm x={124} y={236} scale={0.78} lean={8} />
      <Palm x={262} y={234} scale={0.9} lean={12} />
    </svg>
  );
}

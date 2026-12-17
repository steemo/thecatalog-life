/**
 * Paradise Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 29: a green garden with a gentle river and a
 *     softly glowing arched gate, picturing hope and peace. No people are
 *     drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="-6" width="8" height="30" rx="3" fill="#8B5E3C" />
      <circle cx="0" cy="-22" r="22" fill="#5FAE72" />
      <circle cx="-14" cy="-10" r="14" fill="#6BB874" />
      <circle cx="14" cy="-10" r="14" fill="#6BB874" />
    </g>
  );
}

export default function ParadiseIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A peaceful green garden with a gentle river and a softly glowing arched gate">
      <defs>
        <linearGradient id="pa-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BFE3F2" />
          <stop offset="100%" stopColor="#FFF6DC" />
        </linearGradient>
        <radialGradient id="pa-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FFF1B8" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFF1B8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pa-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ED8EC" />
          <stop offset="100%" stopColor="#62B4D3" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#pa-sky)" />
      <motion.circle
        cx="200"
        cy="112"
        r="96"
        fill="url(#pa-glow)"
        initial={false}
        animate={reduce ? undefined : { opacity: [0.7, 1, 0.7] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Distant hills and garden ground */}
      <path d="M0 160 C80 140 160 156 240 148 C320 140 370 154 400 148 L400 280 L0 280 Z" fill="#B5DDA0" />
      <path d="M0 214 C100 196 220 214 320 206 C360 203 385 208 400 206 L400 280 L0 280 Z" fill="#9CCB86" />
      {/* Arched gate with light */}
      <path d="M160 160 L160 108 C160 78 240 78 240 108 L240 160 Z" fill="#FFF3C4" stroke="#E2C36E" strokeWidth="3" />
      <path d="M150 160 L150 106 C150 66 250 66 250 106 L250 160" fill="none" stroke="#E2C36E" strokeWidth="6" strokeLinecap="round" />
      {/* River winding to the viewer */}
      <path d="M190 160 C200 190 160 206 176 232 C190 256 150 268 140 280 L270 280 C262 262 280 250 266 232 C254 214 230 196 214 160 Z" fill="url(#pa-river)" />
      {[0, 1].map((i) =>
        reduce ? (
          <path key={i} d={`M${196 + i * 10} ${214 + i * 24} q18 -5 36 0`} stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
        ) : (
          <motion.path
            key={i}
            d="M0 0 q18 -5 36 0"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ x: 200 + i * 10, y: 206 + i * 24, opacity: 0 }}
            animate={{ x: 194 + i * 10, y: 232 + i * 24, opacity: [0, 0.7, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 1.5, ease: 'easeInOut' }}
          />
        )
      )}
      <Tree x={70} y={196} s={1.1} />
      <Tree x={120} y={206} s={0.8} />
      <Tree x={312} y={198} s={1} />
      <Tree x={352} y={210} s={0.75} />
    </svg>
  );
}

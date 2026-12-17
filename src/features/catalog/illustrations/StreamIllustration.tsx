/**
 * Stream Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 17: a clear stream running between green banks,
 *     picturing a quiet, clean heart. No people are drawn, and motion is
 *     switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

export default function StreamIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A clear stream with pebbles running between green banks">
      <defs>
        <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D5ECF4" />
          <stop offset="100%" stopColor="#F4F8E8" />
        </linearGradient>
        <linearGradient id="st-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A5DDEE" />
          <stop offset="100%" stopColor="#62B4D3" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#st-sky)" />
      <path d="M0 120 C70 96 150 112 230 100 C310 88 360 104 400 98 L400 280 L0 280 Z" fill="#B5DDA0" />
      {/* Stream winding towards the viewer */}
      <path d="M190 112 C200 140 150 160 170 190 C190 220 120 240 110 280 L300 280 C290 240 260 224 262 196 C264 170 236 150 232 112 Z" fill="url(#st-water)" />
      {/* Flowing highlights */}
      {[0, 1, 2].map((i) =>
        reduce ? (
          <path key={i} d={`M${200 + i * 8} ${150 + i * 34} q20 -6 40 0`} stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
        ) : (
          <motion.path
            key={i}
            d="M0 0 q20 -6 40 0"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ x: 196 + i * 8, y: 146 + i * 34, opacity: 0 }}
            animate={{ x: 190 + i * 8, y: 176 + i * 34, opacity: [0, 0.7, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 1.2, ease: 'easeInOut' }}
          />
        )
      )}
      {/* Pebbles */}
      <ellipse cx="156" cy="258" rx="12" ry="6" fill="#C7B8A2" />
      <ellipse cx="282" cy="262" rx="14" ry="7" fill="#B9AA95" />
      <ellipse cx="216" cy="268" rx="9" ry="5" fill="#D3C6B2" />
      <ellipse cx="250" cy="224" rx="7" ry="4" fill="#C7B8A2" />
      {/* Reeds and flowers on the banks */}
      {[40, 54, 340, 354].map((x, i) => (
        <path key={x} d={`M${x} 240 C${x + 3} 210 ${x - 3} 190 ${x + 2} ${176 + (i % 2) * 12}`} stroke="#4B8F5B" strokeWidth="4" strokeLinecap="round" fill="none" />
      ))}
      {[[80, 210], [96, 222], [318, 206], [332, 224]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#FFF3C4" />
      ))}
    </svg>
  );
}

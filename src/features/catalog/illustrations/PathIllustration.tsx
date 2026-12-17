/**
 * Path Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 6: a winding path with footprints leading uphill
 *     toward a sunrise, picturing a road someone has already walked.
 *     No people are drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

// Footprints alternate left and right, shrinking toward the horizon.
const STEPS: Array<{ x: number; y: number; s: number; side: number }> = [
  { x: 196, y: 258, s: 1.0, side: -1 },
  { x: 206, y: 240, s: 0.92, side: 1 },
  { x: 196, y: 224, s: 0.84, side: -1 },
  { x: 204, y: 209, s: 0.76, side: 1 },
  { x: 214, y: 195, s: 0.68, side: -1 },
  { x: 224, y: 183, s: 0.6, side: 1 },
  { x: 236, y: 172, s: 0.52, side: -1 },
  { x: 248, y: 163, s: 0.45, side: 1 },
  { x: 260, y: 155, s: 0.38, side: -1 },
];

export default function PathIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="A winding path with footprints leading toward a sunrise"
    >
      <defs>
        <linearGradient id="ph-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCD9B6" />
          <stop offset="100%" stopColor="#FFF1CC" />
        </linearGradient>
      </defs>

      <rect width="400" height="280" fill="url(#ph-sky)" />

      {/* Sunrise */}
      <circle cx="300" cy="150" r="70" fill="#FFE9A8" opacity="0.6" />
      <circle cx="300" cy="150" r="38" fill="#F6C453" />

      {/* Far and near hills */}
      <path d="M0 160 C60 130 120 140 180 156 C240 172 300 140 400 152 L400 280 L0 280 Z" fill="#B7DDB0" />
      <path d="M0 196 C80 170 150 186 230 190 C300 194 350 176 400 184 L400 280 L0 280 Z" fill="#86C595" />
      <path d="M0 238 C90 216 180 232 260 236 C330 240 370 226 400 230 L400 280 L0 280 Z" fill="#5BAA7A" />

      {/* Winding path */}
      <path
        d="M170 280 C180 240 230 232 210 204 C192 180 250 172 266 152 C276 148 282 150 284 152 C272 164 226 176 232 198 C240 226 214 244 232 280 Z"
        fill="#EAD9B5"
      />

      {/* Footprints appear one after another */}
      {STEPS.map((p, i) => (
        <motion.g
          key={i}
          transform={`translate(${p.x + p.side * 8 * p.s} ${p.y}) scale(${p.s})`}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ duration: 0.4, delay: 0.3 + i * 0.25 }}
        >
          <ellipse cx="0" cy="0" rx="5" ry="8" fill="#9A7A4A" />
          <ellipse cx="0" cy="-11" rx="3.5" ry="3" fill="#9A7A4A" />
        </motion.g>
      ))}

      {/* A few wildflowers */}
      <g>
        <circle cx="62" cy="244" r="4" fill="#F29CB0" />
        <circle cx="92" cy="252" r="3.5" fill="#F6C453" />
        <circle cx="336" cy="248" r="4" fill="#B49BE0" />
        <circle cx="362" cy="256" r="3.5" fill="#F29CB0" />
      </g>
    </svg>
  );
}

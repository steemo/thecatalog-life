/**
 * Cloth Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 22: a folded white cloth and a pair of plain
 *     sandals on warm sand, picturing the simplicity and equality of Hajj.
 *     No people are drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

export default function ClothIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A folded white cloth and a pair of plain sandals resting on warm sand under a rising sun">
      <defs>
        <linearGradient id="cl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCE3B8" />
          <stop offset="100%" stopColor="#FFF4DC" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#cl-sky)" />
      <motion.circle
        cx="200"
        cy="120"
        r="58"
        fill="#F6B25B"
        initial={false}
        animate={reduce ? undefined : { opacity: [0.85, 1, 0.85] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="200" cy="120" r="90" fill="#FFE9A8" opacity="0.35" />
      {/* Dunes */}
      <path d="M0 176 C70 152 150 168 220 178 C290 188 350 160 400 172 L400 280 L0 280 Z" fill="#F0D4A0" />
      <path d="M0 220 C90 200 190 218 270 216 C330 214 370 206 400 210 L400 280 L0 280 Z" fill="#E6C183" />
      {/* Folded white cloth */}
      <rect x="112" y="196" width="120" height="30" rx="6" fill="#FFFFFF" stroke="#E3DACB" strokeWidth="2" />
      <path d="M112 206 L232 206 M112 216 L232 216" stroke="#E8DFD0" strokeWidth="2" />
      <rect x="124" y="180" width="96" height="20" rx="5" fill="#FBF8F2" stroke="#E3DACB" strokeWidth="2" />
      {/* Plain sandals: sole, toe strap and heel strap */}
      <g stroke="#6B4A2B" strokeWidth="2" strokeLinejoin="round">
        <path d="M262 236 C252 220 258 198 272 196 C286 196 290 216 284 236 Z" fill="#C79A66" />
        <path d="M298 238 C288 222 294 200 308 198 C322 198 326 218 320 238 Z" fill="#C79A66" />
      </g>
      <g stroke="#6B4A2B" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M264 214 L282 208 M264 208 L282 214" />
        <path d="M300 216 L318 210 M300 210 L318 216" />
      </g>
    </svg>
  );
}

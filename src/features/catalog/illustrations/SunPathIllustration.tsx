/**
 * Sun Path Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 10: the sun's arc across the sky from dawn to
 *     night with five glowing marks, picturing five prayers spread through
 *     the day. No people are drawn, and motion is switched off for
 *     reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

// Five marks along the arc, from dawn on the left to night on the right.
const MARKS: Array<{ x: number; y: number; fill: string }> = [
  { x: 60, y: 168, fill: '#F6A5B8' },
  { x: 126, y: 106, fill: '#F6C453' },
  { x: 200, y: 82, fill: '#F6A04D' },
  { x: 274, y: 106, fill: '#E4577A' },
  { x: 340, y: 168, fill: '#B49BE0' },
];

export default function SunPathIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="The sun's path across the sky with five glowing marks"
    >
      <defs>
        <linearGradient id="sp-sky" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FCD9B6" />
          <stop offset="45%" stopColor="#BFE3F5" />
          <stop offset="70%" stopColor="#F7C9C0" />
          <stop offset="100%" stopColor="#9C94D6" />
        </linearGradient>
      </defs>

      <rect width="400" height="280" fill="url(#sp-sky)" />

      {/* Dotted arc of the day */}
      <path
        d="M30 200 C90 40 310 40 370 200"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="3"
        strokeDasharray="2 9"
        strokeLinecap="round"
        fill="none"
      />

      {/* Five glowing marks appear one after another */}
      {MARKS.map((m, i) => (
        <motion.g
          key={m.x}
          initial={reduce ? false : { opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 + i * 0.3, ease: 'backOut' }}
          style={{ transformOrigin: `${m.x}px ${m.y}px` }}
        >
          <circle cx={m.x} cy={m.y} r="20" fill={m.fill} opacity="0.28" />
          <circle cx={m.x} cy={m.y} r="11" fill={m.fill} />
          <circle cx={m.x} cy={m.y} r="4" fill="#FFFFFF" />
        </motion.g>
      ))}

      {/* Hills and a small plant that is watered a little each day */}
      <path d="M0 214 C80 196 170 214 250 216 C330 218 370 204 400 208 L400 280 L0 280 Z" fill="#86C595" />
      <path d="M0 246 C100 232 190 248 270 246 C340 244 376 238 400 240 L400 280 L0 280 Z" fill="#5BAA7A" />
      <path d="M196 246 C196 238 196 232 197 226" stroke="#3E8F5F" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M197 228 C186 226 182 220 182 214 C190 214 196 220 197 228 Z" fill="#4FA66F" />
      <path d="M197 228 C208 226 212 220 212 214 C204 214 198 220 197 228 Z" fill="#6FBE86" />
    </svg>
  );
}

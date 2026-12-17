/**
 * Kite Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 5: a colourful kite flying freely on one steady
 *     string, picturing a heart that is free of many pulls and held by one.
 *     Nature only (no people), with motion switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

export default function KiteIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="A colourful kite flying freely on a single string above green hills"
    >
      <defs>
        <linearGradient id="kt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BFE3F5" />
          <stop offset="100%" stopColor="#FFF4DA" />
        </linearGradient>
      </defs>

      {/* Sky and sun */}
      <rect width="400" height="280" fill="url(#kt-sky)" />
      <circle cx="68" cy="58" r="44" fill="#FFE9A8" opacity="0.6" />
      <circle cx="68" cy="58" r="26" fill="#F6C453" />

      {/* Clouds */}
      <g fill="#FFFFFF" opacity="0.9">
        <rect x="262" y="196" width="80" height="16" rx="8" />
        <rect x="282" y="184" width="42" height="16" rx="8" />
        <rect x="150" y="40" width="60" height="14" rx="7" />
        <rect x="164" y="29" width="30" height="14" rx="7" />
      </g>

      {/* Hills */}
      <path d="M0 232 C70 206 150 214 220 230 C290 246 350 218 400 226 L400 280 L0 280 Z" fill="#9AD1A4" />
      <path d="M0 256 C90 240 170 256 250 252 C320 248 370 242 400 246 L400 280 L0 280 Z" fill="#5BAA7A" />

      {/* Kite, tail and string sway together around the hand-hold point */}
      <motion.g
        style={{ transformOrigin: '120px 236px' }}
        animate={reduce ? undefined : { rotate: [-1.6, 1.6, -1.6] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* One steady string */}
        <path d="M120 236 C170 200 230 176 262 152" stroke="#7A5232" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Tail with bows */}
        <path d="M262 152 C246 172 276 184 262 204 C252 218 272 226 266 240" stroke="#7A5232" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M258 176 l-8 -5 v10 z M274 180 l8 -5 v10 z" fill="#F29CB0" />
        <path d="M262 206 l-8 -5 v10 z M270 222 l8 -5 v10 z" fill="#6FB7C9" />

        {/* Kite body, four coloured panels */}
        <path d="M262 52 L262 102 L222 102 Z" fill="#F29CB0" />
        <path d="M262 52 L302 102 L262 102 Z" fill="#F6C453" />
        <path d="M222 102 L262 102 L262 152 Z" fill="#6FBE86" />
        <path d="M262 102 L302 102 L262 152 Z" fill="#B49BE0" />
        {/* Cross sticks */}
        <line x1="262" y1="52" x2="262" y2="152" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" />
        <line x1="222" y1="102" x2="302" y2="102" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" />
      </motion.g>
    </svg>
  );
}

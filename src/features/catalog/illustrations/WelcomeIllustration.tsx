/**
 * Welcome Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG of a sunrise over soft green hills with a small sprout.
 *     Used on the introduction page to give a calm, welcoming first impression.
 *     Nature only (no figures), with motion switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const RAY_COUNT = 12;

export default function WelcomeIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 260"
      className={className}
      role="img"
      aria-label="A sun rising over green hills with a small sprout"
    >
      <defs>
        <radialGradient id="wl-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft glow behind the sun */}
      <circle cx="200" cy="150" r="110" fill="url(#wl-glow)" />

      {/* Slowly turning rays */}
      <motion.g
        style={{ transformOrigin: '200px 150px' }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={reduce ? undefined : { duration: 160, ease: 'linear', repeat: Infinity }}
      >
        {Array.from({ length: RAY_COUNT }).map((_, i) => (
          <line
            key={i}
            x1="200"
            y1="76"
            x2="200"
            y2="58"
            stroke="#F6C453"
            strokeWidth="5"
            strokeLinecap="round"
            transform={`rotate(${(360 / RAY_COUNT) * i} 200 150)`}
          />
        ))}
      </motion.g>

      {/* Sun */}
      <motion.circle
        cx="200"
        cy="150"
        r="50"
        fill="#F6C453"
        initial={reduce ? false : { scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{ transformOrigin: '200px 150px' }}
      />

      {/* Soft clouds */}
      <g fill="#FFFFFF" opacity="0.85">
        <rect x="40" y="70" width="70" height="16" rx="8" />
        <rect x="58" y="58" width="40" height="16" rx="8" />
        <rect x="290" y="96" width="64" height="14" rx="7" />
        <rect x="304" y="85" width="34" height="14" rx="7" />
      </g>

      {/* Hills, back to front */}
      <path d="M0 196 C70 150 140 160 210 190 C280 218 340 170 400 186 L400 260 L0 260 Z" fill="#B7DDB0" />
      <path d="M0 214 C80 182 160 204 240 214 C300 222 350 200 400 208 L400 260 L0 260 Z" fill="#86C595" />
      <path d="M0 236 C90 218 170 236 250 238 C320 240 360 226 400 230 L400 260 L0 260 Z" fill="#5BAA7A" />

      {/* A small sprout on the front hill */}
      <motion.g
        initial={reduce ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.9, delay: 0.8, ease: 'easeOut' }}
        style={{ transformOrigin: '300px 236px' }}
      >
        <path d="M300 236 C300 226 300 220 301 212" stroke="#3E8F5F" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M301 214 C288 212 282 204 282 196 C292 196 300 202 301 214 Z" fill="#4FA66F" />
        <path d="M301 214 C314 212 320 204 320 196 C310 196 302 202 301 214 Z" fill="#6FBE86" />
      </motion.g>
    </svg>
  );
}

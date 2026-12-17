/**
 * Sapling Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 26: a young plant being watered from a small
 *     can, picturing everyday work as caring for the world. No people are
 *     drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

export default function SaplingIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A small watering can pouring water onto a young green plant">
      <defs>
        <linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D5ECF4" />
          <stop offset="100%" stopColor="#FFF4DC" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#sp-sky)" />
      <circle cx="70" cy="60" r="28" fill="#FFE9A8" opacity="0.85" />
      <path d="M0 220 C100 204 220 220 320 212 C360 209 385 214 400 212 L400 280 L0 280 Z" fill="#B5DDA0" />
      <path d="M0 246 C110 234 230 248 330 242 C365 240 388 244 400 242 L400 280 L0 280 Z" fill="#9CCB86" />
      {/* Soil mound */}
      <ellipse cx="236" cy="236" rx="46" ry="12" fill="#8B5E3C" />
      {/* Sapling */}
      <motion.g
        initial={false}
        animate={reduce ? undefined : { rotate: [-2, 2, -2] }}
        transition={reduce ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '236px 232px' }}
      >
        <path d="M236 232 C236 208 238 192 236 172" stroke="#4B8F5B" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M236 196 C214 196 200 182 198 164 C220 164 234 176 236 196 Z" fill="#7CC27E" />
        <path d="M236 182 C258 182 272 168 274 150 C252 150 238 162 236 182 Z" fill="#6BB874" />
        <path d="M236 172 C228 160 230 148 236 140 C242 148 244 160 236 172 Z" fill="#8BD08C" />
      </motion.g>
      {/* Watering can */}
      <g stroke="#5E7F99" strokeWidth="3" strokeLinejoin="round">
        <path d="M84 106 L142 106 L146 150 L80 150 Z" fill="#8FB4CF" />
        <path d="M142 118 L188 100 L192 108 L146 130 Z" fill="#8FB4CF" />
        <path d="M84 118 C60 116 56 140 84 140" fill="none" strokeWidth="6" strokeLinecap="round" />
      </g>
      <path d="M92 114 L96 144" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      {/* Falling water drops */}
      {[0, 1, 2, 3].map((i) =>
        reduce ? (
          <circle key={i} cx={196 + i * 9} cy={130 + i * 22} r="3.5" fill="#6FC3E8" />
        ) : (
          <motion.circle
            key={i}
            cx={194 + i * 8}
            r="3.5"
            fill="#6FC3E8"
            initial={{ cy: 108, opacity: 0 }}
            animate={{ cy: 200, opacity: [0, 1, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.5, ease: 'easeIn' }}
          />
        )
      )}
    </svg>
  );
}

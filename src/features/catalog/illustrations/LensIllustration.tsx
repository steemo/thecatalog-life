/**
 * Lens Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 24: a magnifying glass over a leaf beside an open
 *     book, picturing curiosity and learning from both the Quran and the
 *     world around us. No people are drawn, and motion is switched off for
 *     reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

export default function LensIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A magnifying glass held over a green leaf, next to an open book">
      <defs>
        <linearGradient id="ls-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCE9C8" />
          <stop offset="100%" stopColor="#FFF6E6" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#ls-bg)" />
      <rect x="0" y="226" width="400" height="54" fill="#C99A68" />
      <rect x="0" y="226" width="400" height="6" fill="#B58655" />
      {/* Open book */}
      <path d="M40 220 C80 200 130 204 160 218 L160 164 C130 150 80 148 40 168 Z" fill="#FFFFFF" stroke="#C7B79B" strokeWidth="2" />
      <path d="M160 218 C190 204 240 200 280 220 L280 168 C240 148 190 150 160 164 Z" fill="#FBF6EA" stroke="#C7B79B" strokeWidth="2" />
      <path d="M58 180 C84 170 116 172 142 182 M58 194 C84 184 116 186 142 196 M178 182 C204 172 236 172 262 182 M178 196 C204 186 236 186 262 196" stroke="#D8CDB6" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Leaf under the lens */}
      <path d="M262 218 C262 170 300 136 346 130 C344 178 312 214 262 218 Z" fill="#7CC27E" />
      <path d="M268 214 C294 190 320 160 340 134" stroke="#3F8F58" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M296 186 L314 188 M310 166 L326 170 M286 200 L302 204" stroke="#3F8F58" strokeWidth="2" strokeLinecap="round" />
      {/* Magnifying glass */}
      <motion.g
        initial={false}
        animate={reduce ? undefined : { rotate: [-2, 2, -2] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '300px 150px' }}
      >
        <circle cx="300" cy="150" r="46" fill="#CDEBF5" fillOpacity="0.55" stroke="#8A6540" strokeWidth="8" />
        <path d="M278 134 C286 122 298 116 312 116" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.8" />
        <path d="M332 184 L372 232" stroke="#8A6540" strokeWidth="12" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}

/**
 * Lantern Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 14: a warm lantern glowing in an evening window,
 *     picturing a safe place to speak. No people are drawn, and
 *     motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

export default function LanternIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A warm lantern glowing in a window at night, with a few stars outside">
      <defs>
        <linearGradient id="ln-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2E3A6B" />
          <stop offset="100%" stopColor="#5A5F9E" />
        </linearGradient>
        <radialGradient id="ln-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FFE08A" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="280" fill="#F3E3C8" />
      {/* Window frame and night sky */}
      <rect x="90" y="24" width="220" height="232" rx="24" fill="#B98B5E" />
      <rect x="104" y="38" width="192" height="204" rx="16" fill="url(#ln-night)" />
      {[[135, 70], [260, 62], [280, 110], [150, 120]].map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="2.5"
          fill="#FFF6D6"
          initial={false}
          animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
          transition={reduce ? undefined : { duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      {/* Sill */}
      <rect x="84" y="236" width="232" height="14" rx="6" fill="#9C7249" />
      {/* Glow */}
      <motion.circle
        cx="200"
        cy="178"
        r="80"
        fill="url(#ln-glow)"
        initial={false}
        animate={reduce ? undefined : { opacity: [0.7, 1, 0.7], scale: [0.96, 1.04, 0.96] }}
        transition={reduce ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '200px 178px' }}
      />
      {/* Lantern */}
      <path d="M200 90 L200 112" stroke="#6B4A2B" strokeWidth="3" />
      <circle cx="200" cy="88" r="5" fill="none" stroke="#6B4A2B" strokeWidth="3" />
      <path d="M176 120 L224 120 L218 112 L182 112 Z" fill="#8A5E36" />
      <path d="M178 120 L222 120 L230 190 L170 190 Z" fill="#FFD36B" stroke="#8A5E36" strokeWidth="3" strokeLinejoin="round" />
      <path d="M200 120 L200 190 M184 120 L178 190 M216 120 L222 190" stroke="#8A5E36" strokeWidth="1.5" opacity="0.6" />
      <rect x="166" y="190" width="68" height="10" rx="4" fill="#8A5E36" />
      {/* Flame */}
      <motion.path
        d="M200 134 C190 148 192 168 200 172 C208 168 210 148 200 134 Z"
        fill="#F6A04D"
        initial={false}
        animate={reduce ? undefined : { scaleY: [1, 1.08, 0.96, 1] }}
        transition={reduce ? undefined : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '200px 172px' }}
      />
    </svg>
  );
}

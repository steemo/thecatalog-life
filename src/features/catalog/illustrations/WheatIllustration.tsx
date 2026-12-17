/**
 * Wheat Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 18: golden ears of wheat swaying in a field,
 *     picturing the Quran's image of a grain that grows many ears.
 *     No people are drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

function Ear({ x, h, sway, delay, reduce }: { x: number; h: number; sway: number; delay: number; reduce: boolean | null }) {
  const top = 250 - h;
  return (
    <motion.g
      initial={false}
      animate={reduce ? undefined : { rotate: [0, sway, 0, -sway, 0] }}
      transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{ transformOrigin: `${x}px 250px` }}
    >
      <path d={`M${x} 250 L${x} ${top + 30}`} stroke="#B89A3E" strokeWidth="4" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <ellipse cx={x - 7} cy={top + 6 + i * 11} rx="5" ry="9" fill="#E8C35A" transform={`rotate(-25 ${x - 7} ${top + 6 + i * 11})`} />
          <ellipse cx={x + 7} cy={top + 6 + i * 11} rx="5" ry="9" fill="#F0CF72" transform={`rotate(25 ${x + 7} ${top + 6 + i * 11})`} />
        </g>
      ))}
      <ellipse cx={x} cy={top - 6} rx="5" ry="9" fill="#E8C35A" />
    </motion.g>
  );
}

export default function WheatIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="Golden ears of wheat swaying in a field under a warm sun">
      <defs>
        <linearGradient id="wh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCD9A8" />
          <stop offset="100%" stopColor="#FFF4DC" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#wh-sky)" />
      <circle cx="320" cy="70" r="34" fill="#F6B25B" />
      <circle cx="320" cy="70" r="54" fill="#FFE9A8" opacity="0.4" />
      <path d="M0 206 C90 190 180 204 260 198 C330 192 370 200 400 196 L400 280 L0 280 Z" fill="#E6D08F" />
      <Ear x={70} h={120} sway={3} delay={0} reduce={reduce} />
      <Ear x={120} h={150} sway={4} delay={0.8} reduce={reduce} />
      <Ear x={170} h={110} sway={3} delay={1.6} reduce={reduce} />
      <Ear x={220} h={165} sway={4} delay={0.4} reduce={reduce} />
      <Ear x={270} h={125} sway={3} delay={1.2} reduce={reduce} />
      <Ear x={320} h={145} sway={4} delay={2} reduce={reduce} />
      <path d="M0 250 L400 250 L400 280 L0 280 Z" fill="#CDB46A" />
    </svg>
  );
}

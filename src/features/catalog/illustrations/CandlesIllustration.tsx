/**
 * Candles Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 19: one candle lighting another, picturing how
 *     sharing a kindness does not make the giver's own light any smaller.
 *     No people are drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

function Flame({ x, y, delay, reduce }: { x: number; y: number; delay: number; reduce: boolean | null }) {
  return (
    <>
      <motion.path
        d={`M${x} ${y - 14} C${x - 11} ${y + 2} ${x - 9} ${y + 18} ${x} ${y + 22} C${x + 9} ${y + 18} ${x + 11} ${y + 2} ${x} ${y - 14} Z`}
        fill="#F6A04D"
        initial={false}
        animate={reduce ? undefined : { scaleY: [1, 1.08, 0.96, 1] }}
        transition={reduce ? undefined : { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay }}
        style={{ transformOrigin: `${x}px ${y + 22}px` }}
      />
      <path d={`M${x} ${y + 2} C${x - 4} ${y + 10} ${x - 3} ${y + 16} ${x} ${y + 18} C${x + 3} ${y + 16} ${x + 4} ${y + 10} ${x} ${y + 2} Z`} fill="#FFE9A8" />
    </>
  );
}

export default function CandlesIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="One lit candle lighting a second candle beside it, in a warm glow">
      <defs>
        <linearGradient id="cd-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A3F6E" />
          <stop offset="100%" stopColor="#6B6FA6" />
        </linearGradient>
        <radialGradient id="cd-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FFC766" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFC766" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="280" fill="url(#cd-bg)" />
            {/* Table */}
      <rect x="0" y="232" width="400" height="48" fill="#B98B5E" />
      <rect x="0" y="232" width="400" height="6" fill="#A37748" />
      {/* Soft glows sit behind the candles so the wax stays clean */}
      <circle cx="135" cy="132" r="64" fill="url(#cd-glow)" />
      <circle cx="255" cy="158" r="64" fill="url(#cd-glow)" />
      {/* Left candle (lit, leaning in) */}
      <rect x="112" y="150" width="46" height="84" rx="5" fill="#FFF3D6" />
      <rect x="112" y="150" width="46" height="10" rx="5" fill="#F4E2B8" />
      <path d="M135 150 L135 140" stroke="#5A4630" strokeWidth="3" />
      <Flame x={135} y={124} delay={0} reduce={reduce} />
      {/* Right candle (being lit) */}
      <rect x="232" y="176" width="46" height="58" rx="5" fill="#FDE8E0" />
      <rect x="232" y="176" width="46" height="10" rx="5" fill="#F2D2C6" />
      <path d="M255 176 L255 166" stroke="#5A4630" strokeWidth="3" />
      <Flame x={255} y={150} delay={0.8} reduce={reduce} />
      {/* Small sparkles of shared light */}
      {[[195, 118], [210, 100], [200, 138]].map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="2.5"
          fill="#FFF6D6"
          initial={false}
          animate={reduce ? undefined : { opacity: [0.2, 1, 0.2] }}
          transition={reduce ? undefined : { duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
        />
      ))}
    </svg>
  );
}

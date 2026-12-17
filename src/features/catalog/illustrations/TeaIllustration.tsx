/**
 * Tea Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 25: two glasses of warm tea on a small tray,
 *     picturing hospitality and gentle character. No people are drawn, and
 *     motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

function Glass({ x, delay, reduce }: { x: number; delay: number; reduce: boolean | null }) {
  return (
    <g>
      {/* Steam */}
      {[0, 1].map((i) => (
        <motion.path
          key={i}
          d={`M${x + 14 + i * 16} 150 C${x + 8 + i * 16} 138 ${x + 22 + i * 16} 130 ${x + 14 + i * 16} 116`}
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          initial={false}
          animate={reduce ? undefined : { opacity: [0.2, 0.8, 0.2], y: [0, -6, 0] }}
          transition={reduce ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: delay + i * 0.6 }}
          opacity={reduce ? 0.6 : undefined}
        />
      ))}
      {/* Glass body */}
      <path d={`M${x} 158 L${x + 56} 158 L${x + 48} 222 L${x + 8} 222 Z`} fill="#F7D9A0" fillOpacity="0.55" stroke="#C9A064" strokeWidth="3" strokeLinejoin="round" />
      <path d={`M${x + 4} 174 L${x + 52} 174 L${x + 48} 222 L${x + 8} 222 Z`} fill="#C8742F" opacity="0.85" />
      <path d={`M${x + 12} 164 L${x + 16} 214`} stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      <rect x={x + 4} y="222" width="48" height="6" rx="3" fill="#C9A064" />
    </g>
  );
}

export default function TeaIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="Two glasses of warm tea with steam rising, on a small round tray">
      <defs>
        <linearGradient id="te-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCE6C4" />
          <stop offset="100%" stopColor="#FFF6E6" />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#te-bg)" />
      <circle cx="320" cy="70" r="30" fill="#FFE9A8" opacity="0.8" />
      <rect x="0" y="232" width="400" height="48" fill="#C99A68" />
      <rect x="0" y="232" width="400" height="6" fill="#B58655" />
      {/* Tray */}
      <ellipse cx="200" cy="232" rx="130" ry="14" fill="#D8B060" stroke="#B88A3E" strokeWidth="3" />
      <ellipse cx="200" cy="228" rx="120" ry="10" fill="#E7C27D" />
      <Glass x={128} delay={0} reduce={reduce} />
      <Glass x={216} delay={1} reduce={reduce} />
    </svg>
  );
}

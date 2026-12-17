/**
 * Moon Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Small SVG crescent moon with stars for the calm one-minute practice card.
 *     Stars twinkle gently, and stay still for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const STARS: Array<{ x: number; y: number; r: number; delay: number }> = [
  { x: 74, y: 18, r: 3, delay: 0 },
  { x: 90, y: 44, r: 2, delay: 0.6 },
  { x: 20, y: 52, r: 2.5, delay: 1.1 },
  { x: 66, y: 74, r: 2, delay: 1.7 },
];

export default function MoonIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="A crescent moon with stars">
      <path
        d="M52 12 A38 38 0 1 0 88 62 A30 30 0 1 1 52 12 Z"
        fill="#FBE8A6"
      />
      {STARS.map((s) => (
        <motion.circle
          key={`${s.x}-${s.y}`}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#FFFFFF"
          animate={reduce ? undefined : { opacity: [0.35, 1, 0.35] }}
          transition={reduce ? undefined : { duration: 3.2, repeat: Infinity, delay: s.delay }}
        />
      ))}
    </svg>
  );
}

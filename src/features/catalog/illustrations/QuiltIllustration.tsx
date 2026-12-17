/**
 * Quilt Illustration
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Hand-built SVG for Day 20: a patchwork quilt stitched from many squares,
 *     picturing family ties as threads that make one strong cloth.
 *     No people are drawn, and motion is switched off for reduced-motion users.
 */
import { motion, useReducedMotion } from 'framer-motion';

const COLOURS = ['#F6B38A', '#9ED0B8', '#F2D26B', '#8FC4E6', '#E9A0B5', '#B9A6E0', '#F6B38A', '#9ED0B8', '#F2D26B', '#8FC4E6', '#E9A0B5', '#B9A6E0'];

export default function QuiltIllustration({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 280" className={className} role="img" aria-label="A colourful patchwork quilt made of many stitched squares">
      <rect width="400" height="280" fill="#FFF1DC" />
      <motion.g
        initial={false}
        animate={reduce ? undefined : { y: [0, -3, 0] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="60" y="40" width="280" height="200" rx="10" fill="#FFFFFF" stroke="#E2C99C" strokeWidth="4" />
        {COLOURS.map((c, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          return (
            <g key={i}>
              <rect x={72 + col * 64} y={52 + row * 62} width="58" height="56" rx="5" fill={c} />
              <rect x={72 + col * 64} y={52 + row * 62} width="58" height="56" rx="5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="5 4" opacity="0.8" />
            </g>
          );
        })}
        {/* A heart in the centre patch */}
        <path d="M200 140 C190 126 172 134 182 148 L200 164 L218 148 C228 134 210 126 200 140 Z" fill="#E0566F" />
      </motion.g>
      <ellipse cx="200" cy="256" rx="130" ry="8" fill="#D9BE8E" opacity="0.5" />
    </svg>
  );
}

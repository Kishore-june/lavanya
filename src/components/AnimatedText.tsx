import { motion } from 'motion/react'
import { memo } from 'react'

// L and Y share one colour (gold). Every other letter has its own. Never explained in the UI.
const SHARED = '#ffd166'
const LETTERS = [
  { c: 'L', color: SHARED }, { c: 'A', color: '#ff7eb6' }, { c: 'V', color: '#7ee0c3' }, { c: 'A', color: '#8ab4ff' },
  { c: 'N', color: '#c79bff' }, { c: 'Y', color: SHARED }, { c: 'A', color: '#ff9f6b' },
]
export const letterColor = (i: number) => LETTERS[i].color

export const LavanyaName = memo(function LavanyaName({ size = 56, reveal = 7, delay = 0.08, float = true }: { size?: number; reveal?: number; delay?: number; float?: boolean }) {
  return (
    <div className="flex justify-center gap-[0.04em] font-bold leading-none select-none" style={{ fontSize: size }} aria-label="LAVANYA">
      {LETTERS.map((l, i) => {
        const glow = l.color === SHARED
        return (
          <motion.span key={i} aria-hidden initial={{ opacity: 0, y: 24, scale: 0.6 }}
            animate={i < reveal ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14, delay: i * delay }}>
            <span className={float ? 'float inline-block' : 'inline-block'} style={{ color: l.color, animationDelay: `${i * 0.3}s`, textShadow: glow ? `0 0 18px ${SHARED}99` : 'none' }}>{l.c}</span>
          </motion.span>
        )
      })}
    </div>
  )
})

export function Lines({ lines, className = '' }: { lines: string[]; className?: string }) {
  return <>{lines.map((t, i) => (
    <motion.p key={i} className={className} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 18, delay: 0.25 + i * 0.35 }}>{t}</motion.p>
  ))}</>
}

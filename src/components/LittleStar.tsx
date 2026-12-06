import { motion } from 'motion/react'
import { memo } from 'react'

export type StarMode = 'guide' | 'orbit' | 'sticker' | 'collect' | 'glow' | 'marker' | 'plain'
const PATH = 'M12 1.5l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.8l7.1-.7z'

export const LittleStar = memo(function LittleStar({ mode = 'plain', size = 36, className = '', onClick }: { mode?: StarMode; size?: number; className?: string; onClick?: () => void }) {
  const marker = mode === 'marker'
  return (
    <motion.svg viewBox="0 0 24 28" width={size} height={size * 1.15} className={className} onClick={onClick} role={onClick ? 'button' : 'img'} aria-label="little star"
      animate={mode === 'sticker' ? { rotate: [-8, -4, -8] } : mode === 'orbit' ? { rotate: 360 } : { y: [0, -6, 0], scale: mode === 'glow' ? [1, 1.12, 1] : 1 }}
      transition={{ repeat: Infinity, duration: mode === 'orbit' ? 9 : 3.2, ease: 'easeInOut' }}
      style={{ filter: mode === 'sticker' ? 'drop-shadow(1px 2px 0 #0003)' : 'drop-shadow(0 0 8px #ffd166aa)', overflow: 'visible', cursor: onClick ? 'pointer' : undefined }}>
      {marker && <path d="M12 27c-5-6-8-9.5-8-14a8 8 0 0116 0c0 4.5-3 8-8 14z" fill="#ff7eb6" transform="translate(0 -1)" />}
      <path d={PATH} fill="#ffd166" stroke={mode === 'sticker' ? '#fff' : 'none'} strokeWidth="1.4" transform={marker ? 'translate(5 3.5) scale(.58)' : undefined} />
      {marker && <><circle cx="10.6" cy="9.6" r=".6" fill="#1b1740" /><circle cx="13.4" cy="9.6" r=".6" fill="#1b1740" /></>}
      {!marker && <><circle cx="9.6" cy="10.5" r=".9" fill="#1b1740" /><circle cx="14.4" cy="10.5" r=".9" fill="#1b1740" /><path d="M10 13.2q2 1.6 4 0" stroke="#1b1740" strokeWidth=".8" fill="none" strokeLinecap="round" /></>}
    </motion.svg>
  )
})

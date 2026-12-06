import { motion } from 'motion/react'
export function ProgressBar({ index, total }: { index: number; total: number }) {
  return (
    <div className="flex gap-1.5 items-center" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1} aria-label={`Scene ${index + 1} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <motion.span key={i} className="h-1.5 rounded-full bg-white" animate={{ width: i === index ? 22 : 7, opacity: i <= index ? 0.95 : 0.3 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }} />
      ))}
    </div>
  )
}

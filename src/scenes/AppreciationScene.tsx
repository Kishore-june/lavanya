import { motion } from 'motion/react'
import { useEffect } from 'react'
import { LittleStar } from '../components/LittleStar'
import { useStore } from '../store'

const LINES = ['Someone who loves her family.', 'Someone who genuinely cares about others.', 'Someone whose laughter brings happiness.', 'Someone who deserves to be appreciated.',
  'Keep being the person you are.', 'You deserve happiness, kindness and beautiful memories.']
export default function AppreciationScene() {
  const { s, set } = useStore()
  useEffect(() => {
    if (s.appr >= LINES.length) return
    const t = setTimeout(() => set({ appr: s.appr + 1 }), s.appr === 0 ? 500 : 2200)
    return () => clearTimeout(t)
  }, [s.appr, set])
  return (
    <div className="relative h-full scene-scroll flex flex-col items-center justify-center text-center px-8 gap-4 font-hand text-3xl">
      {[0, 1, 2].map((i) => <motion.div key={i} className="absolute rounded-full bg-white/5 blur-2xl" style={{ width: 200, height: 200, left: `${i * 30}%`, top: `${10 + i * 25}%` }} animate={{ x: [0, 30, 0], y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 9 + i * 2, ease: 'easeInOut' }} />)}
      {LINES.slice(0, s.appr).map((t, i) => (
        <motion.p key={i} initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }} animate={{ opacity: i < s.appr - 2 ? 0.55 : 1, y: 0, filter: 'blur(0px)' }} transition={{ type: 'spring', stiffness: 60, damping: 16 }} className="flex items-center gap-2 max-w-sm">
          {i === s.appr - 1 && <LittleStar mode="glow" size={24} />}{t}
        </motion.p>
      ))}
    </div>
  )
}

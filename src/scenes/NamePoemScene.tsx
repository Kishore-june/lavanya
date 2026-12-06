import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { LavanyaName, letterColor } from '../components/AnimatedText'
import { LittleStar } from '../components/LittleStar'
import { useStore } from '../store'

const POEM = ['Little moments become beautiful memories.', 'A heart that finds happiness in the people around her.', 'Vibrant laughter that makes ordinary days brighter.',
  'Always caring, even in the smallest ways.', 'Never forgetting the people who matter.', 'Your presence makes more difference than you know.', 'And may life always give you reasons to smile.']
const L = 'LAVANYA'
export default function NamePoemScene() {
  const { s, set, skip } = useStore()
  const n = s.poem
  const [lines, setLines] = useState(n) // poem lines trail the letters; revisiting shows everything instantly
  useEffect(() => { if (lines >= n) return; const t = setTimeout(() => setLines(lines + 1), skip ? 0 : 750); return () => clearTimeout(t) }, [lines, n, skip])
  // Letters appear on their own: the first after a second, then one every 3 seconds. Revisiting shows everything instantly.
  useEffect(() => { if (n >= 7) return; const t = setTimeout(() => set({ poem: n + 1 }), skip ? 300 : n === 0 ? 1000 : 3000); return () => clearTimeout(t) }, [n, skip, set])
  const done = lines >= 7
  return (
    <div className="h-full scene-scroll flex flex-col items-center justify-center text-center px-6 gap-4">
      <div className="relative"><LavanyaName size={52} reveal={n} delay={0} />
        <motion.div className="absolute -top-8" animate={{ left: `${Math.max(0, n - 1) * 14.3 + 2}%` }} initial={false} transition={{ type: 'spring', stiffness: 90, damping: 15 }}><LittleStar mode="glow" size={28} /></motion.div></div>
      <div className="space-y-1.5 max-w-sm min-h-[14rem]">
        {POEM.slice(0, lines).map((t, i) => (
          <motion.p key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 16 }} className="text-white/90">
            <b style={{ color: letterColor(i) }}>{L[i]}</b> – {t}
          </motion.p>
        ))}
      </div>
      {done && (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="max-w-sm space-y-2 font-hand text-2xl">
          <p>Some people make memories.</p><p>Some people become memories worth keeping.</p><p>And some make the world a little brighter simply by being themselves.</p>
        </motion.div>
      )}
    </div>
  )
}

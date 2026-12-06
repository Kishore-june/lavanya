import { motion } from 'motion/react'
import { LittleStar } from '../components/LittleStar'
import { useStore } from '../store'
import { tap } from '../sfx'

const EMO = ['🎈', '✨', '🎀', '🍰', '🌟', '🎁']
export default function WelcomeScene() {
  const { go } = useStore()
  return (
    <div className="relative h-full scene-scroll flex flex-col items-center justify-center text-center px-6 gap-3">
      {EMO.map((e, i) => <span key={i} className="float absolute text-2xl opacity-70" style={{ left: `${8 + i * 17}%`, top: `${6 + (i % 3) * 9}%`, animationDelay: `${i * 0.6}s` }}>{e}</span>)}
      {[10, 85, 30, 70].map((l, i) => <span key={i} className="twinkle absolute" style={{ left: `${l}%`, top: `${40 + i * 12}%`, animationDelay: `${i * 0.7}s` }}>⭐</span>)}
      <div className="flex items-end gap-5 mt-10">
        <div className="relative"><LittleStar mode="guide" size={44} className="absolute -top-8 -right-8" />
          <svg viewBox="0 0 80 90" width="84" height="94" aria-label="Waving character">
            <ellipse cx="40" cy="84" rx="22" ry="4" fill="#0003" /><rect x="22" y="48" width="36" height="34" rx="16" fill="#ff7eb6" />
            <circle cx="40" cy="32" r="22" fill="#ffd9b8" /><path d="M18 30a22 22 0 0144 0c-8-8-30-8-44 0z" fill="#5a3a5e" />
            <circle cx="32" cy="34" r="2.4" fill="#1b1740" /><circle cx="48" cy="34" r="2.4" fill="#1b1740" /><path d="M33 42q7 7 14 0" stroke="#1b1740" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <circle cx="27" cy="40" r="3.5" fill="#ff9bb5" opacity=".6" /><circle cx="53" cy="40" r="3.5" fill="#ff9bb5" opacity=".6" />
            <motion.g style={{ transformOrigin: '60px 56px' }} animate={{ rotate: [0, -28, 8, -28, 0] }} transition={{ repeat: Infinity, duration: 2, repeatDelay: 1.2 }}>
              <rect x="58" y="22" width="9" height="36" rx="4.5" fill="#ffd9b8" /></motion.g>
          </svg>
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/25 px-3 py-1 font-mono text-3xl tracking-widest" aria-label="Clock showing 05:00">05:00</div>
        <motion.div className="text-5xl" animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 3 }}>🎁</motion.div>
      </div>
      <motion.div className="max-w-sm space-y-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 16, delay: 0.2 }}>
        <h1 className="text-3xl font-semibold">Hey Lavanya! 👀</h1>
        <p className="text-white/80">Before you start...</p>
        <p>This little experience may take around 5 minutes to explore.</p>
        <p className="text-white/85">So, make yourself comfortable, find some free time and enjoy every little surprise.</p>
        <p className="text-white/85">No rush. Take your time!</p>
        <p className="font-semibold">It's made just for you! ✨</p>
      </motion.div>
      <motion.button whileTap={{ scale: 0.94 }} whileHover={{ scale: 1.04 }} onClick={() => { tap(); go(1) }}
        className="mt-3 rounded-full px-7 h-13 py-3 text-lg font-semibold text-[#1b1740] bg-[#ffd166] shadow-[0_0_30px_#ffd16688]">Okay, Let's Begin ✨</motion.button>
    </div>
  )
}

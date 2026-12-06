import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { BirthdayCake } from '../components/BirthdayCake'
import { LavanyaName } from '../components/AnimatedText'
import { LittleStar } from '../components/LittleStar'
import { burst } from '../components/ConfettiEffect'
import { useStore } from '../store'
import { blip, chime } from '../sfx'

export default function BirthdayScene() {
  const { s, set } = useStore()
  const done = s.blown.length === 5
  const prev = useRef(done)
  useEffect(() => { if (done && !prev.current) { burst(true); chime() } prev.current = done }, [done])
  const toggle = (i: number) => { if (s.blown.includes(i)) return; blip(300, 0.15); set({ blown: [...s.blown, i] }) }
  const blowAll = async () => {
    // Try the microphone; fall back to a simple tap-driven blow if unavailable or denied
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true })
      const ac = new AudioContext(), an = ac.createAnalyser(), src = ac.createMediaStreamSource(st); src.connect(an)
      const buf = new Uint8Array(an.fftSize), t0 = performance.now()
      const loop = () => {
        an.getByteTimeDomainData(buf)
        const peak = Math.max(...buf.map((b) => Math.abs(b - 128)))
        if (peak > 40 || performance.now() - t0 > 6000) { st.getTracks().forEach((t) => t.stop()); ac.close(); set({ blown: [0, 1, 2, 3, 4] }) } else requestAnimationFrame(loop)
      }
      loop()
    } catch { set({ blown: [0, 1, 2, 3, 4] }) }
  }
  return (
    <div className="relative h-full scene-scroll flex flex-col items-center text-center px-5 pt-safe gap-2 text-[#4a2a5e]">
      {['🎈', '🎈', '🎈', '🎈'].map((b, i) => <span key={i} className="float absolute text-4xl" style={{ [i % 2 ? 'right' : 'left']: `${3 + i * 2}%`, top: `${12 + i * 14}%`, animationDelay: `${i * 0.5}s`, filter: `hue-rotate(${i * 70}deg)` }}>{b}</span>)}
      <motion.h1 className="text-4xl font-bold text-white [text-shadow:0_2px_10px_rgba(0,0,0,.35)]" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 150, damping: 12 }}>HAPPY BIRTHDAY</motion.h1>
      <LavanyaName size={42} />
      <div className="relative w-full flex justify-center">
        <BirthdayCake blown={s.blown} onToggle={toggle} celebrate={done} />
        {done && <div className="absolute top-0 right-6"><LittleStar mode="orbit" size={40} /></div>}
      </div>
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div key="a" exit={{ opacity: 0 }} className="flex flex-col items-center gap-2">
            <p className="font-medium">Tap the candles to blow them out 🕯️</p>
            <button onClick={blowAll} className="rounded-full bg-white/80 px-5 h-[44px] font-semibold active:scale-95 transition-transform">Blow them out 💨</button>
          </motion.div>
        ) : (
          <motion.div key="b" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-1 max-w-sm text-white drop-shadow">
            <p className="text-xl font-semibold">Wish made! 🎉 Happy Birthday, Lavanya!</p>
            <p>Today is all about you.</p>
            <p>May your day be filled with happiness, laughter and beautiful memories.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

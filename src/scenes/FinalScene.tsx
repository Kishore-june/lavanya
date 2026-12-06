import { AnimatePresence, motion } from 'motion/react'
import { RotateCcw } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { LavanyaName } from '../components/AnimatedText'
import { LittleStar } from '../components/LittleStar'
import { burst } from '../components/ConfettiEffect'
import { useStore } from '../store'
import { giftSound, tap } from '../sfx'
import type { SceneProps } from '../components/SceneManager'

const MSG = ['Well, Lavanya...', "That's all from my little corner of creativity.", "I didn't have an expensive gift in mind.", 'I just wanted to create something different, something you could enjoy and remember.',
  'Keep smiling, keep caring and keep being yourself.', 'You are special in your own way.', 'Happy Birthday, Lavanya!']

// Heart outline, unit square (0..1). Starts and ends at the bottom tip. Outline only, never filled.
const HEART: [number, number][] = Array.from({ length: 73 }, (_, i) => {
  const t = Math.PI - (i / 72) * 2 * Math.PI
  const x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
  return [(x + 16) / 32, 0.04 + (12.4 - y) / 32]
})
const BEADS = [6, 14, 22, 30, 42, 50, 58, 66] // tiny stars that sit ON the line (never inside the heart)
const T = 7

export default function FinalScene({ onJump }: SceneProps) {
  const { s, set, reset, skip } = useStore()
  const root = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ w: 360, h: 600 })
  const instant = useRef(s.opened).current // returning to a finished scene: show it settled
  const [n, setN] = useState(s.opened ? MSG.length : 0)
  const [sky, setSky] = useState(s.opened)
  const D = skip ? 0.01 : T
  useEffect(() => {
    const el = root.current; if (!el) return
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight })); ro.observe(el)
    setBox({ w: el.clientWidth, h: el.clientHeight }); return () => ro.disconnect()
  }, [])
  useEffect(() => {
    if (!s.opened || n >= MSG.length) return
    const t = setTimeout(() => setN(n + 1), skip ? 0 : n === 0 ? 900 : 2300)
    return () => clearTimeout(t)
  }, [s.opened, n, skip])

  const g = useMemo(() => {
    const size = Math.min(box.w * 0.9, box.h * 0.55), ox = (box.w - size) / 2, oy = box.h * 0.03
    const pts = HEART.map(([u, v]) => [ox + u * size, oy + v * size] as [number, number])
    const start: [number, number] = [box.w / 2, box.h * 0.5]
    const route = [start, ...pts]
    const seg = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1]))
    const tot = seg.reduce((a, b) => a + b, 0)
    const cum = [0]; seg.forEach((d) => cum.push(cum[cum.length - 1] + d))
    const times = cum.map((c) => c / tot)
    return { size, ox, oy, pts, route, times, heartTop: oy + size }
  }, [box])

  const open = () => { if (s.opened) return; giftSound(); burst(); set({ opened: true }) }
  const launch = () => { tap(); setSky(true); setTimeout(() => burst(true), D * 1000) }
  const phase = !s.opened ? 'hidden' : sky ? 'sky' : 'msg'
  const last = g.pts[g.pts.length - 1]
  const lineStart = g.times[1] // the line starts when the star reaches the heart's tip

  return (
    <div ref={root} className="relative h-full overflow-hidden text-center">
      {[...Array(14)].map((_, i) => <span key={i} className="twinkle absolute h-1 w-1 rounded-full bg-white" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `${i * 0.3}s` }} />)}

      {/* The Little Star: pops out of the gift, waits above the message, then flies to the heart's tip and draws the heart outline */}
      <motion.div className="absolute z-10 pointer-events-none" style={{ x: '-50%', y: '-50%' }}
        initial={instant ? { left: last[0], top: last[1], opacity: 1, scale: 1 } : { left: box.w / 2, top: box.h * 0.5, opacity: 0, scale: 0.3 }}
        animate={phase === 'hidden' ? { opacity: 0, scale: 0.3, left: box.w / 2, top: box.h * 0.5 }
          : phase === 'msg' ? { opacity: 1, scale: 1, left: box.w / 2, top: box.h * 0.12 }
          : { opacity: 1, scale: 1, left: g.route.map((p) => p[0]), top: g.route.map((p) => p[1]) }}
        transition={phase === 'sky' ? { duration: D, times: g.times, ease: 'linear' } : { type: 'spring', stiffness: 60, damping: 12 }}>
        <LittleStar mode="glow" size={34} />
      </motion.div>

      <AnimatePresence mode="wait">
        {!s.opened ? (
          <motion.div key="gift" exit={{ opacity: 0, scale: 1.4 }} transition={{ duration: 0.4 }} className="h-full flex flex-col items-center justify-center gap-4">
            <motion.button onClick={open} aria-label="Open the gift" animate={{ rotate: [0, -6, 6, -4, 0], y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.4 }} className="text-[88px] leading-none">🎁</motion.button>
            <p className="font-hand text-2xl">One last thing. Tap the gift.</p>
          </motion.div>
        ) : !sky ? (
          <motion.div key="msg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="h-full scene-scroll flex flex-col items-center justify-center gap-3 px-8 pt-16 max-w-md mx-auto">
            {MSG.slice(0, n).map((t, i) => <motion.p key={i} initial={instant ? false : { opacity: 0, y: 14 }} animate={{ opacity: i === MSG.length - 1 ? 1 : 0.85, y: 0 }} className={i === MSG.length - 1 ? 'font-hand text-4xl text-[#ffd166]' : 'text-lg'}>{t}</motion.p>)}
            {n < MSG.length ? <button onClick={() => setN(MSG.length)} className="text-xs text-white/60 underline mt-3 h-[44px]">show all</button>
              : <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} onClick={launch} className="mt-3 rounded-full bg-[#ffd166] text-[#1b1740] font-semibold px-6 h-[46px]">Follow the star ✨</motion.button>}
          </motion.div>
        ) : (
          <motion.div key="sky" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="relative h-full">
            {/* glowing line followed by the star: heart OUTLINE only, no fill */}
            <svg width={box.w} height={box.h} className="absolute inset-0" aria-hidden>
              <motion.path d={'M' + g.pts.map((p) => p.join(' ')).join(' L')} fill="none" stroke="#ffd166" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 6px #ffd166) drop-shadow(0 0 14px #ffd16688)' }}
                {...({ initial: instant ? { pathLength: 1 } : { pathLength: 0 }, animate: { pathLength: 1 } } as object)} transition={{ delay: instant ? 0 : D * lineStart, duration: D * (1 - lineStart), ease: 'linear' }} />
            </svg>
            {BEADS.map((k, i) => <motion.div key={i} className="absolute" style={{ left: g.pts[k][0], top: g.pts[k][1], x: '-50%', y: '-50%' }} initial={instant ? false : { opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: g.times[k + 1] * D, type: 'spring', stiffness: 140, damping: 12 }}><LittleStar mode="plain" size={13} /></motion.div>)}
            <div className="absolute left-0 right-0 flex justify-center" style={{ top: g.oy + g.size * 0.36 }}><LavanyaName size={Math.min(34, g.size * 0.105)} /></div>
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 px-8" style={{ top: g.heartTop + 12 }}>
              <motion.div initial={instant ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D * 0.9, duration: 1.2 }} className="font-hand text-2xl space-y-1.5"><p>Some little things are worth remembering.</p><p>Just like some people are worth appreciating.</p></motion.div>
              <motion.button initial={instant ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D + 0.4 }} onClick={() => { tap(); reset(); onJump(0) }} className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-5 h-[44px]"><RotateCcw size={16} />Replay</motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

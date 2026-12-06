import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { LittleStar } from '../components/LittleStar'
import { burst } from '../components/ConfettiEffect'
import { useStore } from '../store'
import { blip, chime, giftSound, tap } from '../sfx'

const MOODS: Record<string, string> = {
  'Happy 😄': 'Of course you are. The sun just checked in to see how you do it.',
  'Sleepy 😴': 'Birthday nap approved. Cake can wait. (Not for long.)',
  'Crazy 🤪': 'Excellent. Normal was getting boring anyway.',
  'Foodie 🍕': 'Rule one: the birthday person always gets the first slice.',
  'Queen Mode 👑': 'Crown on. Everyone else, please curtsy responsibly.',
}
const QUIZ = [
  { q: 'What should you do before blowing out the candles?', a: ['Count them twice', 'Make a wish', 'Hide the cake'], c: 1 },
  { q: 'Which of these is NOT a real cake flavour?', a: ['Chocolate', 'Vanilla', 'Spaghetti'], c: 2 },
  { q: "What is the birthday person's main job today?", a: ['Do the dishes', 'Enjoy being the star', 'Work overtime'], c: 1 },
]
const OBJ = ['🎩', '🪴', '📚', '🧦', '☕']
const TABS = ['Mood', 'Quiz', 'Hidden gift']

export default function FunScene() {
  const { s, set, go } = useStore()
  const [tab, setTab] = useState(0)
  const [autoM, setAutoM] = useState(false), [autoQ, setAutoQ] = useState(false)
  // the flow keeps moving: a fresh mood pick leads to the quiz, a finished quiz leads to the hidden gift (button, or after a short pause)
  useEffect(() => { if (!autoM || tab !== 0) return; const t = setTimeout(() => { setTab(1); setAutoM(false) }, 3500); return () => clearTimeout(t) }, [autoM, tab, s.mood])
  useEffect(() => { if (!autoQ || tab !== 1) return; const t = setTimeout(() => { setTab(2); setAutoQ(false) }, 3500); return () => clearTimeout(t) }, [autoQ, tab])
  const nextBtn = 'rounded-full bg-[#1b1740] text-white px-5 h-[44px] font-semibold animate-pulse'
  const q = s.quiz, qDone = q.i >= QUIZ.length
  const pick = (k: number) => {
    if (q.picked !== null) return
    const ok = k === QUIZ[q.i].c; ok ? chime() : blip(220, 0.2)
    set({ quiz: { ...q, picked: k, score: q.score + (ok ? 1 : 0) } })
  }
  const next = () => { tap(); const i = q.i + 1; set({ quiz: { ...q, i, picked: null } }); if (i >= QUIZ.length) { burst(); setAutoQ(true) } }
  const hunt = (i: number) => {
    if (s.found || s.tried.includes(i)) return
    if (i === s.giftObj) { set({ found: true, tried: [...s.tried, i] }); giftSound(); burst(true) } else { blip(240, 0.15); set({ tried: [...s.tried, i] }) }
  }
  return (
    <div className="h-full scene-scroll px-4 pt-safe flex flex-col items-center gap-3 text-[#1b1740]">
      <div className="flex gap-1 rounded-full bg-white/40 p-1" role="tablist">
        {TABS.map((t, i) => <button key={t} role="tab" aria-selected={tab === i} onClick={() => { tap(); setTab(i) }} className="relative px-3 h-[40px] rounded-full text-sm font-semibold">
          {tab === i && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-white shadow" transition={{ type: 'spring', stiffness: 300, damping: 28 }} />}<span className="relative">{t}</span></button>)}
      </div>
      <p className="text-sm font-medium flex items-center gap-1"><LittleStar mode="collect" size={18} />{[s.mood && 1, qDone && 1, s.found && 1].filter(Boolean).length}/3 stars collected</p>
      <AnimatePresence mode="wait">
        <motion.section key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }} className="w-full max-w-sm bg-white/60 rounded-3xl p-4 space-y-3 text-center">
          {tab === 0 && <>
            <h3 className="text-xl font-bold">Choose your mood</h3>
            <div className="flex flex-wrap justify-center gap-2">{Object.keys(MOODS).map((m) => <motion.button key={m} whileTap={{ scale: 0.92 }} onClick={() => { tap(); set({ mood: m }); setAutoM(true) }} className={`px-4 h-[44px] rounded-full font-semibold ${s.mood === m ? 'bg-[#ff7eb6] text-white' : 'bg-white'}`}>{m}</motion.button>)}</div>
            <AnimatePresence mode="wait">{s.mood && <motion.p key={s.mood} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="font-hand text-2xl">{MOODS[s.mood]}</motion.p>}</AnimatePresence>
            {s.mood && <button className={nextBtn} onClick={() => { tap(); setAutoM(false); setTab(1) }}>Next: Quiz ➜</button>}</>}
          {tab === 1 && (qDone ? <><h3 className="text-xl font-bold">Quiz complete! 🎉</h3><p>You got {q.score} out of {QUIZ.length}. Birthday expert confirmed.</p>
            <div className="flex flex-wrap justify-center gap-2"><button className={nextBtn} onClick={() => { tap(); setAutoQ(false); setTab(2) }}>Next: Hidden gift ➜</button>
              <button className="rounded-full bg-white px-4 h-[44px] font-semibold" onClick={() => { setAutoQ(false); set({ quiz: { i: 0, score: 0, picked: null } }) }}>Play again</button></div></> : <>
            <div className="h-1.5 rounded-full bg-white/60 overflow-hidden"><motion.div className="h-full bg-[#7ee0c3] origin-left" animate={{ scaleX: q.i / QUIZ.length }} initial={false} /></div>
            <p className="text-xs">Question {q.i + 1} of {QUIZ.length}</p><h3 className="text-lg font-bold">{QUIZ[q.i].q}</h3>
            {QUIZ[q.i].a.map((a, k) => { const done = q.picked !== null; const good = done && k === QUIZ[q.i].c; const bad = done && k === q.picked && !good
              return <motion.button key={a} animate={bad ? { x: [0, -8, 8, -4, 0] } : good ? { scale: [1, 1.06, 1] } : {}} onClick={() => pick(k)} className={`w-full h-[46px] rounded-2xl font-semibold ${good ? 'bg-[#7ee0c3]' : bad ? 'bg-[#ff9f9f]' : 'bg-white'}`}>{a}</motion.button> })}
            {q.picked !== null && <button className="rounded-full bg-[#1b1740] text-white px-5 h-[40px]" onClick={next}>{q.i + 1 === QUIZ.length ? 'Finish' : 'Next'}</button>}</>)}
          {tab === 2 && <>
            <h3 className="text-xl font-bold">Find the hidden gift</h3><p className="text-sm">One of these is hiding something. Tap to look.</p>
            <div className="flex justify-center gap-2 flex-wrap">{OBJ.map((o, i) => { const t = s.tried.includes(i), hit = s.found && i === s.giftObj
              return <motion.button key={i} whileTap={{ scale: 0.85 }} animate={hit ? { rotate: [0, -15, 15, 0], scale: [1, 1.3, 1] } : {}} onClick={() => hunt(i)} aria-label={`Object ${i + 1}`} className="h-16 w-16 rounded-2xl bg-white text-3xl grid place-items-center">{hit ? '🎁' : t ? '💨' : o}</motion.button> })}</div>
            {s.found ? <motion.p initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="font-hand text-2xl">Found it! ✨ Surprise: you've earned one extra slice of cake. No questions asked. 🍰</motion.p>
              : s.tried.length > 0 && <p className="text-sm">Nothing there... try another!</p>}
            {s.found && <button className={nextBtn} onClick={() => { tap(); go(1) }}>Continue ➜</button>}</>}
        </motion.section>
      </AnimatePresence>
    </div>
  )
}

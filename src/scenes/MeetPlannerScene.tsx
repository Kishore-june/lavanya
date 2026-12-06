import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Copy } from 'lucide-react'
import { useMemo, useState } from 'react'
import { LittleStar } from '../components/LittleStar'
import { burst } from '../components/ConfettiEffect'
import { buildMessage, canShare, copyText, pretty, shareText } from '../services/planShare'
import { useStore, type Plan } from '../store'
import { chime, tap } from '../sfx'

const TIMES = ['Morning', 'Afternoon', 'Evening'], ACTS = ['Coffee ☕', 'Food outing 🍜', 'Shopping 🛍️', 'Walking and talking 🚶‍♀️']
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const chip = (on: boolean) => `h-[44px] px-4 rounded-full font-semibold border ${on ? 'bg-[#4a2a5e] text-white border-[#4a2a5e]' : 'bg-white/80 border-white'}`

function Calendar({ value, onPick }: { value: string; onPick: (d: string) => void }) {
  const today = useMemo(() => { const t = new Date(); t.setHours(0, 0, 0, 0); return t }, [])
  const [m, setM] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const first = m.getDay(), days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate()
  const canBack = m > new Date(today.getFullYear(), today.getMonth(), 1)
  return (
    <div className="bg-white/70 rounded-2xl p-3">
      <div className="flex items-center justify-between mb-2">
        <button aria-label="Previous month" disabled={!canBack} onClick={() => setM(new Date(m.getFullYear(), m.getMonth() - 1, 1))} className="h-[40px] w-10 grid place-items-center disabled:opacity-30"><ChevronLeft /></button>
        <b>{m.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</b>
        <button aria-label="Next month" onClick={() => setM(new Date(m.getFullYear(), m.getMonth() + 1, 1))} className="h-[40px] w-10 grid place-items-center"><ChevronRight /></button>
      </div>
      <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-1 text-center text-xs opacity-60">{'SMTWTFS'.split('').map((d, i) => <span key={i}>{d}</span>)}</div>
      <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-1 mt-1">
        {Array.from({ length: first }, (_, i) => <span key={'b' + i} />)}
        {Array.from({ length: days }, (_, k) => {
          const d = new Date(m.getFullYear(), m.getMonth(), k + 1), id = iso(d), past = d < today, sel = id === value
          return <button key={id} disabled={past} aria-pressed={sel} aria-label={pretty(id)} onClick={() => { tap(); onPick(id) }}
            className={`relative h-[40px] rounded-xl text-sm font-medium disabled:opacity-25 ${sel ? 'text-white' : ''}`}>
            {sel && <motion.span layoutId="day" className="absolute inset-0 rounded-xl bg-[#ff7eb6]" transition={{ type: 'spring', stiffness: 320, damping: 26 }} />}<span className="relative">{k + 1}</span></button>
        })}
      </div>
    </div>
  )
}

export default function MeetPlannerScene() {
  const { s, set } = useStore()
  const { plan, step } = s
  const [busy, setBusy] = useState(false), [err, setErr] = useState(''), [manual, setManual] = useState(false), [copied, setCopied] = useState(false)
  const up = (p: Partial<Plan>) => set({ plan: { ...plan, ...p } })
  const ready = !!(plan.date && plan.time && plan.activity)
  const text = buildMessage(plan), share = canShare()
  const done = (how: 'copied' | 'shared') => { chime(); burst(true); set({ sent: true, how, step: 3 }) }
  // Success is only shown when the details were really copied or handed to the share sheet.
  const copy = async (): Promise<boolean> => {
    if (await copyText(text)) return true
    setManual(true); setErr("I couldn't copy automatically. Please select the text below and copy it yourself, then tap the button again."); return false
  }
  const send = async () => {
    if (busy) return
    setBusy(true); setErr(''); setManual(false)
    if (share) {
      const r = await shareText(text)
      if (r === 'shared') done('shared')
      else if (r === 'cancelled') setErr('Sharing was cancelled, nothing has been sent yet. Tap again whenever you are ready.')
      else if (await copy()) done('copied')
    } else if (await copy()) done('copied')
    setBusy(false)
  }
  const copyAgain = async () => { if (await copyText(text)) setCopied(true) }
  return (
    <div className="h-full scene-scroll px-4 pt-safe pb-4 text-[#4a2a5e]">
      <div className="max-w-sm mx-auto">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }} className="space-y-3">
            {step === 0 && <div className="text-center space-y-3 pt-6"><svg viewBox="0 0 200 120" className="w-56 mx-auto" aria-label="Cosy café"><rect x="10" y="30" width="180" height="84" rx="8" fill="#f5dcb8"/><path d="M4 34l12-26h168l12 26z" fill="#ff7eb6"/><path d="M16 8l8 26M52 8l4 26M88 8l0 26M124 8l-4 26M160 8l-8 26" stroke="#fff" strokeWidth="9" opacity=".85"/>
<rect x="24" y="48" width="64" height="40" rx="6" fill="#bfe8f2"/><rect x="108" y="52" width="62" height="62" rx="6" fill="#8a5a44"/><circle cx="162" cy="86" r="3" fill="#ffd166"/>
<g className="float"><path d="M44 70h24v10a8 8 0 01-8 8h-8a8 8 0 01-8-8z" fill="#fff"/><path d="M52 62q-4-6 0-10M60 62q-4-6 0-10" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round"/></g>
<rect x="20" y="104" width="70" height="8" rx="4" fill="#8a5a44"/></svg>
              <p className="text-xl font-semibold">Okay, one more thing...</p><p className="text-xl">We should actually meet sometime!</p><p className="font-hand text-3xl">Let's stop postponing it.</p>
              <button className="rounded-full bg-[#4a2a5e] text-white px-6 h-[46px] font-semibold" onClick={() => set({ step: 1 })}>Pick what works for you</button></div>}
            {step === 1 && <>
              <h3 className="font-bold flex items-center gap-2"><LittleStar mode="marker" size={22} />When?</h3>
              <Calendar value={plan.date} onPick={(d) => up({ date: d })} />
              {plan.date && <p className="text-center font-semibold">{pretty(plan.date)}</p>}
              <div className="flex flex-wrap gap-2">{TIMES.map((t) => <button key={t} aria-pressed={plan.time === t} className={chip(plan.time === t)} onClick={() => up({ time: t })}>{t}</button>)}</div>
              <h3 className="font-bold">What shall we do?</h3>
              <div className="flex flex-wrap gap-2">{ACTS.map((a) => <button key={a} aria-pressed={plan.activity === a} className={chip(plan.activity === a)} onClick={() => up({ activity: a })}>{a}</button>)}</div>
              <label className="block font-bold">Where? <input value={plan.location} maxLength={120} onChange={(e) => up({ location: e.target.value })} placeholder="A café, a mall, anywhere..." className="mt-1 w-full h-[44px] rounded-xl px-3 font-normal bg-white/80 text-base" /></label>
              <label className="block font-bold">Message (optional) <textarea value={plan.message} maxLength={400} rows={2} onChange={(e) => up({ message: e.target.value })} className="mt-1 w-full rounded-xl px-3 py-2 font-normal bg-white/80" /></label>
              <button disabled={!ready} onClick={() => set({ step: 2 })} className="w-full h-[46px] rounded-full bg-[#4a2a5e] text-white font-semibold disabled:opacity-40">Review</button></>}
            {step === 2 && <>
              <h3 className="font-bold text-xl">Take a last look</h3>
              <pre className="whitespace-pre-wrap break-words bg-white/80 rounded-2xl p-4 font-[inherit]">{`Date: ${plan.date && pretty(plan.date)}\nTime: ${plan.time}\nActivity: ${plan.activity}\nLocation: ${plan.location || 'Not decided yet'}${plan.message ? `\nMessage: ${plan.message}` : ''}`}</pre>
              <p className="text-sm rounded-xl bg-white/60 p-3">This is only a <b>preferred plan</b>, not a confirmed appointment. {share ? 'Tapping the button opens your share options' : 'Tapping the button copies the details'} so you can send them to me. I'll check the date and message you afterwards.</p>
              {err && <p role="alert" className="rounded-xl bg-white/90 text-[#a02040] p-3 text-sm">{err}</p>}
              {manual && <textarea readOnly rows={5} value={text} onFocus={(e) => e.currentTarget.select()} className="w-full rounded-xl px-3 py-2 bg-white/90" />}
              <div className="flex gap-2"><button disabled={busy} onClick={() => set({ step: 1 })} className="flex-1 h-[46px] rounded-full bg-white/80 font-semibold">Edit</button>
                <button disabled={busy} onClick={send} className="flex-[2] h-[46px] rounded-full bg-[#ff7eb6] text-white font-semibold disabled:opacity-60">{busy ? 'One moment...' : "Let's Plan! ✨"}</button></div></>}
            {step === 3 && <div className="text-center space-y-3 pt-4"><LittleStar mode="marker" size={56} className="mx-auto" />
              <p className="text-2xl font-bold">{s.how === 'shared' ? 'Yay! Your preference is on its way! ✨' : 'Yay! Your plan details are copied! ✨'}</p>
              {s.how === 'copied' && <p className="text-sm">Paste them in a message to me and send it.</p>}
              <p>I'll take a look at the date you selected and message you once I've checked it.</p>
              <p className="text-sm">It's a preferred plan, not a confirmed appointment.</p>
              <p>Until then, consider this a little plan waiting to happen!</p><p className="text-xl">See you soon! 😊</p>
              <div className="flex flex-wrap justify-center gap-2">
                <button onClick={copyAgain} className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 h-[44px] font-semibold"><Copy size={16} />{copied ? 'Copied!' : 'Copy details'}</button>
                <button onClick={() => set({ sent: false, how: '', step: 1 })} className="rounded-full bg-white/50 px-4 h-[44px] font-semibold">Change my plan</button></div></div>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

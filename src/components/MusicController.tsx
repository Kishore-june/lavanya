import { Music, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { setSound } from '../sfx'

// Music plays by default. Browsers only allow audio after a touch/click, so if autoplay is blocked it starts on her first tap.
// The audio element lives at app level so it never restarts between scenes.
export function MusicController() {
  const [on, setOn] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [hint, setHint] = useState(true)
  const a = useRef<HTMLAudioElement>(null)
  useEffect(() => { const t = setTimeout(() => setHint(false), 5000); return () => clearTimeout(t) }, [])
  useEffect(() => {
    setSound(on)
    const el = a.current
    if (!el) return
    if (!on) { el.pause(); return }
    el.volume = 0.25
    let off = () => {}
    el.play().catch(() => {
      const start = () => { el.play().catch(() => {}); off() }
      off = () => { window.removeEventListener('pointerdown', start); window.removeEventListener('keydown', start) }
      window.addEventListener('pointerdown', start, { once: true }); window.addEventListener('keydown', start, { once: true })
    })
    return () => off()
  }, [on])
  const toggle = () => {
    const el = a.current
    if (on && el?.paused) { el.play().catch(() => {}); return } // autoplay was blocked: first tap starts it instead of turning it off
    setHint(false); setOn(!on)
  }
  return (
    <>
      <audio ref={a} src={`${import.meta.env.BASE_URL}audio/background-music.mp3`} loop preload="auto" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button onClick={toggle} aria-pressed={on} aria-label={on ? 'Music is on. Tap to turn music off' : 'Music is off. Tap to turn music on'}
        style={{ top: 'calc(0.75rem + env(safe-area-inset-top, 0px))', right: 'calc(0.75rem + env(safe-area-inset-right, 0px))' }}
        className={`absolute z-40 h-[44px] pl-3 pr-4 flex items-center gap-2 rounded-full backdrop-blur border text-sm font-medium active:scale-95 transition-transform ${on ? 'bg-[#ffd166] text-[#1b1740] border-white/60 shadow-[0_0_18px_#ffd16688]' : 'bg-white/15 border-white/25'}`}>
        {on ? <span className="flex items-end gap-[3px] h-4" aria-hidden>{[0, 1, 2].map((i) => <span key={i} className={playing ? 'eq' : ''} style={{ width: 3, height: playing ? undefined : 8, background: '#1b1740', borderRadius: 2, animationDelay: `${i * 0.18}s` }} />)}</span> : <VolumeX size={18} />}
        <Music size={16} className="hidden" />
        <span>{on ? 'Music on' : 'Music off'}</span>
      </button>
      {hint && on && <p className="absolute z-40 text-xs rounded-full bg-black/40 backdrop-blur px-3 py-1 pointer-events-none" style={{ top: 'calc(1.1rem + env(safe-area-inset-top, 0px))', right: 'calc(8.6rem + env(safe-area-inset-right, 0px))' }}>Tap to stop music anytime ➜</p>}
    </>
  )
}

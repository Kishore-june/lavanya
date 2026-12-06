import { ChevronLeft, ChevronRight, FastForward } from 'lucide-react'
import { ProgressBar } from './ProgressBar'
import { useStore } from '../store'
import { tap } from '../sfx'

export function Navigation({ index, total, onPrev, onNext }: { index: number; total: number; onPrev: () => void; onNext: () => void }) {
  const { skip, setSkip } = useStore()
  const btn = 'flex items-center gap-1 rounded-full px-3.5 h-[44px] text-sm font-medium backdrop-blur bg-white/15 active:scale-95 transition-transform disabled:opacity-30 border border-white/20'
  return (
    <nav className="absolute bottom-0 inset-x-0 z-30 pt-2 flex flex-col items-center gap-2" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))', paddingLeft: 'max(0.75rem, env(safe-area-inset-left))', paddingRight: 'max(0.75rem, env(safe-area-inset-right))' }}>
      <ProgressBar index={index} total={total} />
      <div className="flex w-full max-w-md justify-between items-center gap-2">
        <button className={btn} disabled={index === 0} onClick={() => { tap(); onPrev() }} aria-label="Previous scene"><ChevronLeft size={18} />Back</button>
        <button className={`${btn} ${skip ? 'bg-white/35' : ''}`} onClick={() => setSkip(!skip)} aria-pressed={skip} aria-label="Skip animations"><FastForward size={16} /><span className="whitespace-nowrap">{skip ? 'Skipping' : 'Skip'}</span></button>
        <button className={`${btn} bg-white/30`} disabled={index === total - 1} onClick={() => { tap(); onNext() }} aria-label="Continue">Continue<ChevronRight size={18} /></button>
      </div>
    </nav>
  )
}

import { useCallback, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { StoreProvider } from './store'
import { SceneManager } from './components/SceneManager'

export default function App() {
  const [dir, setDir] = useState({ index: 0, d: 1 })
  const go = useCallback((d: number) => setDir((o) => { const n = Math.min(6, Math.max(0, o.index + d)); return n === o.index ? o : { index: n, d: d > 0 ? 1 : -1 } }), [])
  const jump = useCallback((i: number) => setDir((o) => ({ index: i, d: i > o.index ? 1 : -1 })), [])
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative mx-auto h-full w-full max-w-[460px] overflow-hidden sm:shadow-[0_0_60px_#000a]">
        <StoreProvider go={go}><SceneManager index={dir.index} d={dir.d} onJump={jump} /></StoreProvider>
      </div>
    </MotionConfig>
  )
}

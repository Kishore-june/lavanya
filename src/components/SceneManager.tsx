import { AnimatePresence, MotionConfig, motion, useIsPresent, useReducedMotion, type Variants } from 'motion/react'
import { Suspense, lazy, useEffect, type ComponentType } from 'react'
import { Navigation } from './Navigation'
import { LittleStar } from './LittleStar'
import { MusicController } from './MusicController'
import { useStore } from '../store'
import { SCENE_THEMES } from '../theme'
import WelcomeScene from '../scenes/WelcomeScene'
import BirthdayScene from '../scenes/BirthdayScene'
import NamePoemScene from '../scenes/NamePoemScene'
const FunScene = lazy(() => import('../scenes/FunScene'))
const AppreciationScene = lazy(() => import('../scenes/AppreciationScene'))
const MeetPlannerScene = lazy(() => import('../scenes/MeetPlannerScene'))
const FinalScene = lazy(() => import('../scenes/FinalScene'))

const SCENES: ComponentType<SceneProps>[] = [WelcomeScene, BirthdayScene, NamePoemScene, FunScene, AppreciationScene, MeetPlannerScene, FinalScene]
// Per-scene transition style + animated background (cross-faded as opacity layers, GPU friendly)
const STYLE = ['fade', 'zoom', 'fade', 'slide', 'fade', 'slide', 'zoom'] as const
const BG = SCENE_THEMES.map((s) => s.bg)
type Cus = { t: string; d: number }
const V: Variants = {
  enter: ({ t, d }: Cus) => ({ opacity: 0, x: t === 'slide' ? d * 70 : 0, scale: t === 'zoom' ? (d > 0 ? 0.92 : 1.08) : 1 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: ({ t, d }: Cus) => ({ opacity: 0, x: t === 'slide' ? d * -70 : 0, scale: t === 'zoom' ? (d > 0 ? 1.08 : 0.92) : 1, transition: { duration: 0.4, ease: 'easeIn' } }),
}

// A small star streaks across the screen on every scene change: the same character links all eight scenes.
function StarTransit({ index, d }: { index: number; d: number }) {
  const { skip } = useStore(), reduced = useReducedMotion()
  if (skip || reduced) return null
  const L = d > 0 ? ['-10%', '110%'] : ['110%', '-10%']
  return (
    <>{[0, 1, 2, 3].map((k) => (
      <motion.div key={`${index}-${k}`} className="pointer-events-none absolute z-20" style={{ marginLeft: -12 }} initial={{ left: L[0], top: '70%', opacity: 0 }}
        animate={{ left: L[1], top: ['70%', '34%', '52%'], opacity: [0, 1, 0] }} transition={{ duration: 1.2, ease: 'easeInOut', delay: k * 0.07 }}>
        {k === 0 ? <LittleStar mode="glow" size={26} /> : <span className="block rounded-full bg-[#ffd166]" style={{ width: 9 - k * 2, height: 9 - k * 2, opacity: 0.8 - k * 0.2, boxShadow: '0 0 8px #ffd166' }} />}
      </motion.div>
    ))}</>
  )
}

// A leaving scene must never swallow taps meant for the one arriving.
function Shell({ children, ...rest }: React.ComponentProps<typeof motion.main>) {
  const present = useIsPresent()
  return <motion.main {...rest} style={{ ...rest.style, pointerEvents: present ? 'auto' : 'none' }}>{children}</motion.main>
}

export function SceneManager({ index, d, onJump }: { index: number; d: number; onJump: (i: number) => void }) {
  const { go, skip } = useStore()
  const Scene = SCENES[index]
  useEffect(() => { void import('../scenes/FunScene') }, [])  // prefetch while she reads
  return (
    <div className="relative h-full w-full overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div key={'bg' + index} className="absolute inset-0 will-change-[opacity]" style={{ background: BG[index] }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: skip ? 0 : 0.9 }} />
      </AnimatePresence>
      <AnimatePresence initial={false} custom={{ t: STYLE[index], d }}>
        <Shell key={index} custom={{ t: STYLE[index], d }} variants={V} initial="enter" animate="center" exit="exit"
          transition={skip ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 21, opacity: { duration: 0.35 } }}
          className="absolute inset-0 will-change-transform" style={{ paddingBottom: 'calc(5.5rem + env(safe-area-inset-bottom))' }}>
          <MotionConfig reducedMotion={skip ? 'always' : 'user'}>
            <Suspense fallback={<div className="h-full grid place-items-center text-white/70">✨</div>}>
              <Scene onJump={onJump} />
            </Suspense>
          </MotionConfig>
        </Shell>
      </AnimatePresence>
      <StarTransit key={index} index={index} d={d} />
      <MusicController />
      <Navigation index={index} total={7} onPrev={() => go(-1)} onNext={() => go(1)} />
    </div>
  )
}
export type SceneProps = { onJump: (i: number) => void }

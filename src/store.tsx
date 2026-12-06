import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

export type Plan = { date: string; time: string; activity: string; location: string; message: string }
export type Store = {
  blown: number[]; poem: number; mood: string; quiz: { i: number; score: number; picked: number | null }
  giftObj: number; tried: number[]; found: boolean; appr: number; plan: Plan; step: number; sent: boolean; how: '' | 'copied' | 'shared'; opened: boolean
}
const init = (): Store => ({
  blown: [], poem: 0, mood: '', quiz: { i: 0, score: 0, picked: null }, giftObj: Math.floor(Math.random() * 5),
  tried: [], found: false, appr: 0, plan: { date: '', time: '', activity: '', location: '', message: '' },
  step: 0, sent: false, how: '', opened: false,
})
type Ctx = { s: Store; set: (p: Partial<Store>) => void; reset: () => void; skip: boolean; setSkip: (v: boolean) => void; go: (d: number) => void }
const C = createContext<Ctx>(null!)
export const useStore = () => useContext(C)
export function StoreProvider({ children, go }: { children: ReactNode; go: (d: number) => void }) {
  const [s, setS] = useState(init)
  const [skip, setSkip] = useState(false)
  const set = useCallback((p: Partial<Store>) => setS((o) => ({ ...o, ...p })), [])
  const reset = useCallback(() => setS(init()), [])
  const v = useMemo(() => ({ s, set, reset, skip, setSkip, go }), [s, set, reset, skip, go])
  return <C.Provider value={v}>{children}</C.Provider>
}

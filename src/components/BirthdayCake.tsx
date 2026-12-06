import { motion } from 'motion/react'
const XS = [62, 92, 122, 152, 182]
const COLORS = ['#8ab4ff', '#7ee0c3', '#ffd166', '#c79bff', '#ff7eb6']
export function BirthdayCake({ blown, onToggle, celebrate }: { blown: number[]; onToggle: (i: number) => void; celebrate: boolean }) {
  return (
    <motion.svg viewBox="0 0 240 200" className="w-full max-w-[300px]" animate={celebrate ? { scale: [1, 1.08, 0.97, 1], rotate: [0, -2, 2, 0] } : {}} transition={{ duration: 0.8 }}>
      <ellipse cx="122" cy="188" rx="100" ry="8" fill="#0002" />
      <rect x="30" y="120" width="184" height="62" rx="14" fill="#ff9f6b" /><rect x="30" y="120" width="184" height="16" rx="8" fill="#ffd9b8" />
      <rect x="48" y="84" width="148" height="44" rx="12" fill="#ff7eb6" />
      <path d="M48 96q15 14 30 0t30 0 30 0 30 0 30 0v-4a12 12 0 00-12-8H60a12 12 0 00-12 12z" fill="#fff" />
      {[70, 110, 150, 190].map((x) => <circle key={x} cx={x} cy="150" r="5" fill="#fff" opacity=".8" />)}
      {XS.map((x, i) => {
        const out = blown.includes(i)
        return (
          <g key={x} onClick={() => onToggle(i)} style={{ cursor: 'pointer' }} role="button" aria-label={`Candle ${i + 1} ${out ? 'out' : 'lit'}`}>
            <rect x={x - 12} y="36" width="30" height="52" fill="transparent" />
            <rect x={x - 3} y="56" width="7" height="28" rx="2" fill={COLORS[i]} />
            {out ? <motion.circle cx={x} cy="52" r="3" fill="#aaa" initial={{ opacity: 0.8, cy: 54 }} animate={{ opacity: 0, cy: 20 }} transition={{ duration: 1.2 }} />
              : <motion.path d={`M${x + 0.5} 44c6 6 5 11 0 11s-6-5 0-11z`} fill="#ffb347" animate={{ scaleY: [1, 1.2, 0.9, 1], opacity: [1, 0.85, 1] }} style={{ transformOrigin: `${x}px 55px` }} transition={{ repeat: Infinity, duration: 0.7 }} />}
          </g>
        )
      })}
    </motion.svg>
  )
}

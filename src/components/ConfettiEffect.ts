import confetti from 'canvas-confetti'
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export function burst(big = false) {
  if (reduced()) return
  const colors = ['#ffd166', '#ff7eb6', '#7ee0c3', '#8ab4ff', '#c79bff', '#ff9f6b']
  confetti({ particleCount: big ? 120 : 70, spread: 80, origin: { y: 0.65 }, colors })
  if (big) {
    setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors }), 250)
    setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors }), 400)
  }
}

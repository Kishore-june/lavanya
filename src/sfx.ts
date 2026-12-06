let ctx: AudioContext | null = null
export let soundOn = false
export const setSound = (v: boolean) => { soundOn = v }
export function blip(f = 660, d = 0.08, v = 0.04, type: OscillatorType = 'sine') {
  if (!soundOn) return
  try {
    ctx ??= new (window.AudioContext || (window as any).webkitAudioContext)()
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + d)
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + d)
  } catch { /* audio unsupported */ }
}
export const tap = () => blip(520, 0.07)
export const chime = () => [660, 880, 1100].forEach((f, i) => setTimeout(() => blip(f, 0.18, 0.04), i * 110))
export const giftSound = () => [440, 554, 659, 880].forEach((f, i) => setTimeout(() => blip(f, 0.25, 0.035), i * 130))

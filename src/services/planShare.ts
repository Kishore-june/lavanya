import type { Plan } from '../store'
export const pretty = (s: string) => new Date(s + 'T00:00').toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
export const buildMessage = (p: Plan) =>
  `Lavanya's preferred meet-up plan 🌟\n(A preferred plan, not a confirmed appointment)\n\nDate: ${p.date ? pretty(p.date) : ''}\nTime: ${p.time}\nActivity: ${p.activity}\nLocation: ${p.location || 'Not decided yet'}${p.message ? `\nMessage: ${p.message}` : ''}`
export const canShare = () => typeof navigator !== 'undefined' && typeof navigator.share === 'function'

/** Resolves true only if the text really reached the clipboard. */
export async function copyText(t: string): Promise<boolean> {
  try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(t); return true } } catch { /* fall through to legacy copy */ }
  try {
    const a = document.createElement('textarea')
    a.value = t; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;opacity:0;top:0;left:0'
    document.body.appendChild(a); a.select(); a.setSelectionRange(0, t.length)
    const ok = document.execCommand('copy'); a.remove(); return ok
  } catch { return false }
}
export async function shareText(t: string): Promise<'shared' | 'cancelled' | 'failed'> {
  try { await navigator.share({ title: "Lavanya's preferred plan", text: t }); return 'shared' }
  catch (e) { return (e as DOMException).name === 'AbortError' ? 'cancelled' : 'failed' }
}

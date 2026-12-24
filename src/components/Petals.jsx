import { useEffect, useRef } from 'react'

// Falling marigold petals + gold sparkles with depth (z), finger/mouse repulsion and click bursts.
// Trigger a burst from anywhere: window.dispatchEvent(new CustomEvent('burst', { detail: { x, y, count } }))
export default function Petals() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const colors = ['#f59e0b', '#d97706', '#fbbf24', '#fde68a', '#fcd34d']
    const count = innerWidth < 500 ? 10 : 18
    // pre-rendered glow sprite (cheap on phones, unlike shadowBlur)
    const glow = document.createElement('canvas'); glow.width = glow.height = 32
    const g = glow.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16)
    gr.addColorStop(0, 'rgba(255,243,196,1)'); gr.addColorStop(0.4, 'rgba(251,191,36,.55)'); gr.addColorStop(1, 'rgba(251,191,36,0)')
    g.fillStyle = gr; g.fillRect(0, 0, 32, 32)

    let w = 0, h = 0, raf, parts = []
    const mouse = { x: -999, y: -999 }
    const resize = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    const make = (burst, x, y) => {
      const z = Math.random(), spark = Math.random() < 0.25
      return {
        x: burst ? x : Math.random() * w, y: burst ? y : -30 - Math.random() * h * 0.4, z, spark, burst: !!burst,
        s: spark ? 3 + z * 5 : 6 + z * 14,
        vx: burst ? (Math.random() - 0.5) * 10 : (Math.random() - 0.5) * 0.35,
        vy: burst ? -Math.random() * 8 - 2 : 0.18 + z * 0.55,
        r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.09, sway: Math.random() * 6.28,
        c: colors[(Math.random() * colors.length) | 0], life: 1,
      }
    }
    const petal = (s) => {
      ctx.beginPath(); ctx.moveTo(0, -s)
      ctx.bezierCurveTo(s * 0.9, -s * 0.5, s * 0.7, s * 0.7, 0, s)
      ctx.bezierCurveTo(-s * 0.7, s * 0.7, -s * 0.9, -s * 0.5, 0, -s)
      ctx.fill()
    }
    const tick = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy
        if (d2 < 9000) { const f = (1 - d2 / 9000) * 3 * (0.4 + p.z), d = Math.sqrt(d2) + 1; p.vx += (dx / d) * f; p.vy += (dy / d) * f * 0.5 }
        if (p.burst) { p.vy += 0.28; p.life -= 0.008; if (p.life <= 0) { parts.splice(i, 1); continue } }
        else { p.vx *= 0.97; p.x += Math.sin(t / 900 + p.sway) * 0.5 * (0.3 + p.z) }
        p.x += p.vx; p.y += p.vy; p.r += p.vr
        if (!p.burst && p.y > h + 30) { Object.assign(p, make()); }
        if (p.x < -40) p.x = w + 40; else if (p.x > w + 40) p.x = -40
        ctx.save(); ctx.translate(p.x, p.y)
        ctx.globalAlpha = (p.burst ? Math.max(p.life, 0) : 0.72) * (0.2 + p.z * 0.38)
        if (p.spark) {
          ctx.globalAlpha *= 0.55 + 0.45 * Math.sin(t / 220 + p.sway * 3)
          ctx.drawImage(glow, -p.s * 2, -p.s * 2, p.s * 4, p.s * 4)
        } else {
          ctx.rotate(p.r); ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(t / 700 + p.sway)))
          ctx.fillStyle = p.c; petal(p.s)
        }
        ctx.restore()
      }
      raf = requestAnimationFrame(tick)
    }
    const onMove = (e) => { const pt = e.touches ? e.touches[0] : e; mouse.x = pt.clientX; mouse.y = pt.clientY }
    const onLeave = () => { mouse.x = mouse.y = -999 }
    const onBurst = (e) => { const { x, y, count: n = 70 } = e.detail; for (let i = 0; i < n && parts.length < 450; i++) parts.push(make(true, x, y)) }
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) raf = requestAnimationFrame(tick) }
    resize()
    parts = Array.from({ length: count }, () => { const p = make(); p.y = Math.random() * h; return p })
    if (!reduce) raf = requestAnimationFrame(tick)
    addEventListener('resize', resize); addEventListener('pointermove', onMove); addEventListener('touchmove', onMove, { passive: true })
    addEventListener('touchend', onLeave); addEventListener('burst', onBurst); document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', onMove)
      removeEventListener('touchmove', onMove); removeEventListener('touchend', onLeave); removeEventListener('burst', onBurst)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}

export const burst = (x, y, count = 90) => window.dispatchEvent(new CustomEvent('burst', { detail: { x, y, count } }))

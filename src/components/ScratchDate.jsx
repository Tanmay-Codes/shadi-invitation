import { useEffect, useRef, useState } from 'react'
import { useLang } from '@/lib/i18n'

/** Gold foil scratch card — wipe to reveal the wedding date */
export default function ScratchDate({ weekday, day, monthYear, time }) {
  const { t } = useLang()
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const drawing = useRef(false)
  const [done, setDone] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap || done) return

    const paint = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      // Use the card's inner size so the canvas center matches the visible
      // area inside the card border on every device.
      const width = wrap.clientWidth
      const height = wrap.clientHeight
      if (width < 8 || height < 8) return
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = '100%'
      canvas.style.height = '100%'
      const ctx = canvas.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const grad = ctx.createLinearGradient(0, 0, width, height)
      grad.addColorStop(0, '#e8c56a')
      grad.addColorStop(0.45, '#c9a227')
      grad.addColorStop(1, '#a67c1a')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // soft noise speckles
      for (let i = 0; i < 180; i++) {
        ctx.fillStyle = `rgba(255,245,210,${0.08 + Math.random() * 0.18})`
        ctx.beginPath()
        ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 2.2, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.fillStyle = 'rgba(74, 42, 28, 0.78)'
      ctx.font = `600 ${Math.max(15, width * 0.072)}px "Cormorant Garamond", Georgia, serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(
        t({ en: 'Scratch to reveal', hi: 'खुरचकर देखें' }),
        width / 2,
        height / 2,
        width * 0.88,
      )
      setReady(true)
    }

    paint()
    const ro = new ResizeObserver(paint)
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [done, t])

  useEffect(() => {
    if (done) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const pos = (e) => {
      const r = canvas.getBoundingClientRect()
      const src = e.touches?.[0] || e
      return { x: src.clientX - r.left, y: src.clientY - r.top }
    }

    const scratch = (x, y) => {
      // context is already scaled by devicePixelRatio in paint()
      ctx.save()
      ctx.globalCompositeOperation = 'destination-out'
      ctx.beginPath()
      ctx.arc(x, y, 26, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const checkReveal = () => {
      const { width, height } = canvas
      const data = ctx.getImageData(0, 0, width, height).data
      let cleared = 0
      // sample every 4th pixel for speed
      for (let i = 3; i < data.length; i += 16) {
        if (data[i] < 128) cleared++
      }
      const total = data.length / 16
      if (cleared / total > 0.52) {
        setDone(true)
      }
    }

    const down = (e) => {
      drawing.current = true
      const { x, y } = pos(e)
      scratch(x, y)
      e.preventDefault()
    }
    const move = (e) => {
      if (!drawing.current) return
      const { x, y } = pos(e)
      scratch(x, y)
      e.preventDefault()
    }
    const up = () => {
      if (!drawing.current) return
      drawing.current = false
      checkReveal()
    }

    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    canvas.addEventListener('touchstart', down, { passive: false })
    canvas.addEventListener('touchmove', move, { passive: false })
    window.addEventListener('touchend', up)
    return () => {
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      canvas.removeEventListener('touchstart', down)
      canvas.removeEventListener('touchmove', move)
      window.removeEventListener('touchend', up)
    }
  }, [done, ready])

  return (
    <div className={`rp-scratch ${done ? 'is-done' : 'is-live'}`}>
      <div
        className="rp-scratch__card"
        ref={wrapRef}
        tabIndex={0}
        aria-label={t({ en: 'The date', hi: 'तिथि' })}
      >
        <div className="rp-scratch__under">
          <span className="rp-date">
            <span className="rp-date__weekday">{weekday}</span>
            <span className="rp-date__day">{day}</span>
            <span className="rp-date__my">{monthYear}</span>
            <span className="rp-date__time">{time}</span>
          </span>
        </div>
        {!done && <canvas className="rp-scratch__foil" ref={canvasRef} aria-hidden="true" />}
      </div>
    </div>
  )
}

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

/**
 * Layered full-viewport design screen.
 *
 * Layers (back → front):
 *   1. sky       — full-screen background canvas
 *   2. top       — optional overlay (events-top)
 *   3. content   — scrollable rail
 *   4. bottom    — optional front overlay (events-bottom)
 *   — or front   — single front plate (hero arch) instead of top+bottom
 *
 * Modes:
 *   - "pin"  — GSAP pins the stage; only the content rail scrubs (Events)
 *   - "flow" — document scroll; sky/front stay sticky while content flows (Hero)
 */
export default function DesignScrollLayout({
  id,
  className,
  sky,
  top,
  bottom,
  front,
  skyExtra = null,
  mode = 'pin',
  scrub = true,
  windowClassName,
  children,
  as: Tag = 'section',
  'aria-label': ariaLabel,
}) {
  const stageRef = useRef(null)
  const winRef = useRef(null)
  const railRef = useRef(null)

  useLayoutEffect(() => {
    if (mode !== 'pin') return
    const stage = stageRef.current
    const win = winRef.current
    const rail = railRef.current
    if (!stage || !win || !rail) return

    const ctx = gsap.context(() => {
      const travel = () => Math.max(1, rail.scrollHeight - win.clientHeight)
      gsap.fromTo(
        rail,
        { y: 0 },
        {
          y: () => -travel(),
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: () => `+=${travel()}`,
            pin: true,
            pinSpacing: true,
            scrub,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
          },
        },
      )
    }, stage)

    const refresh = () => ScrollTrigger.refresh()
    let refreshFrame = 0
    let active = true
    const scheduleRefresh = () => {
      if (!active || refreshFrame) return
      refreshFrame = requestAnimationFrame(() => {
        refreshFrame = 0
        refresh()
      })
    }
    // Content can change height after mount (language changes, font loading,
    // or a resizable form field). Keep the pinned travel distance in sync.
    const resizeObserver = new ResizeObserver(scheduleRefresh)
    resizeObserver.observe(rail)
    resizeObserver.observe(win)
    const imgs = stage.querySelectorAll('img')
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener('load', scheduleRefresh, { once: true })
    })
    scheduleRefresh()
    document.fonts?.ready?.then(scheduleRefresh)

    return () => {
      active = false
      if (refreshFrame) cancelAnimationFrame(refreshFrame)
      resizeObserver.disconnect()
      ctx.revert()
    }
  }, [mode, scrub])

  const isPin = mode === 'pin'
  const isFlow = mode === 'flow'

  return (
    <Tag
      id={id}
      className={cn('dsl', isPin && 'dsl--pin', isFlow && 'dsl--flow', className)}
      aria-label={ariaLabel}
    >
      <div className="dsl__stage" ref={stageRef}>
        {/* 1) Sky */}
        {isFlow ? (
          <div className="dsl__layer dsl__layer--sky" aria-hidden={!skyExtra}>
            <div className="dsl__pin">
              {sky && <img className="dsl__plate" src={sky} alt="" draggable={false} />}
              {skyExtra}
            </div>
          </div>
        ) : (
          <>
            {sky && <img className="dsl__sky" src={sky} alt="" draggable={false} />}
            {skyExtra}
          </>
        )}

        {/* 2) Top overlay */}
        {top && (
          isFlow ? (
            <div className="dsl__layer dsl__layer--top" aria-hidden="true">
              <div className="dsl__pin">
                <img className="dsl__plate" src={top} alt="" draggable={false} />
              </div>
            </div>
          ) : (
            <img className="dsl__top" src={top} alt="" draggable={false} />
          )
        )}

        {/* 3) Scrollable content */}
        <div
          className={cn(
            'dsl__window',
            isPin && 'dsl__window--pin',
            isFlow && 'dsl__window--flow',
            windowClassName,
          )}
          ref={winRef}
        >
          <div className="dsl__rail" ref={railRef}>
            {children}
          </div>
        </div>

        {/* 4) Bottom overlay */}
        {bottom && (
          isFlow ? (
            <div className="dsl__layer dsl__layer--bottom" aria-hidden="true">
              <div className="dsl__pin">
                <img className="dsl__plate" src={bottom} alt="" draggable={false} />
              </div>
            </div>
          ) : (
            <img className="dsl__bottom" src={bottom} alt="" draggable={false} />
          )
        )}

        {/* Single front plate (hero arch) */}
        {front && (
          isFlow ? (
            <div className="dsl__layer dsl__layer--front" aria-hidden="true">
              <div className="dsl__pin">
                <img className="dsl__plate" src={front} alt="" draggable={false} />
              </div>
            </div>
          ) : (
            <img className="dsl__front" src={front} alt="" draggable={false} />
          )
        )}
      </div>
    </Tag>
  )
}

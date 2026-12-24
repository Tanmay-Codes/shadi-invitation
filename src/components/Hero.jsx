import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useLang } from '@/lib/i18n'
import Mandala, { Toran } from '@/assets/svg/Mandala'
import HeroGarland from '@/assets/svg/HeroGarland'
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

// first visible letter of a name (safe for Devanagari conjuncts)
const initial = (s) => {
  try { return [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s)][0].segment } catch { return [...s][0] }
}
const STARS = ['12% 18%', '30% 8%', '55% 14%', '78% 10%', '88% 26%', '20% 36%', '70% 34%', '45% 28%', '8% 50%', '92% 48%']
  .map((p) => `radial-gradient(1.6px 1.6px at ${p}, #fff 50%, transparent 52%)`).join(',')

function Shutter({ side, letter }) {
  const left = side === 'l'
  return (
    <div className={`shutter-${side} absolute top-0 h-full w-1/2 ${left ? 'rounded-tl-[999px]' : 'rounded-tr-[999px]'} border-2 border-gold/80 bg-gradient-to-b from-[#7a1237] via-[#5b0f2b] to-[#3b0a1f] shadow-2xl`}
      style={{ [left ? 'left' : 'right']: 0, transformOrigin: left ? 'left center' : 'right center', WebkitBackfaceVisibility: 'visible' }}>
      <div className={`absolute inset-2 ${left ? 'rounded-tl-[999px]' : 'rounded-tr-[999px]'} border border-gold/50`} />
      <div className="absolute inset-x-0 top-[26%] flex flex-col items-center">
        <Mandala className="h-24 w-24 text-gold/80" />
        <span className="absolute top-[34px] font-display text-3xl text-gold">{letter}</span>
      </div>
      <div className="absolute inset-x-5 bottom-6 top-[58%] rounded-t-2xl border border-gold/40 bg-black/10" />
      <span className={`absolute top-1/2 h-5 w-5 rounded-full bg-gradient-to-br from-amber-200 to-amber-600 shadow-lg ${left ? 'right-3' : 'left-3'}`} />
    </div>
  )
}

export default function Hero({ details }) {
  const { t } = useLang()
  const root = useRef(null), st = useRef(null)
  const { couple, blessing, events } = details
  const first = events[0], last = events[events.length - 1]

  useEffect(() => {
    const mm = gsap.matchMedia(root.current)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set('.scene', { z: -30 })
      gsap.to('.hero-mandala-a', { rotation: 360, duration: 120, repeat: -1, ease: 'none' })
      gsap.to('.hero-mandala-b', { rotation: -360, duration: 160, repeat: -1, ease: 'none' })
      gsap.to('.scene-mandala', { rotation: 360, duration: 90, repeat: -1, ease: 'none' })
      gsap.to('.float', { y: '+=8', duration: 3.6, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.4 })
      gsap.from('.toran', { y: -40, opacity: 0, duration: 1.1, ease: 'power3.out' })
      gsap.from('.intro', { y: 24, opacity: 0, duration: 1, ease: 'power3.out' })

      // scroll = opening the window. Shutters swing open in 3D, light spills out, scene layers
      // move at different speeds (depth), and the camera dollies into the window.
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${Math.round(innerHeight * 1.3)}`, pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true },
      })
      tl.to('.shutter-l', { rotationY: -112, duration: 0.55, ease: 'power2.inOut' }, 0)
        .to('.shutter-r', { rotationY: 112, duration: 0.55, ease: 'power2.inOut' }, 0)
        .fromTo('.glow', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
        .fromTo('.l-far', { scale: 1 }, { scale: 1.08, duration: 1 }, 0)
        .fromTo('.l-mid', { scale: 1, yPercent: 0 }, { scale: 1.18, yPercent: 3, duration: 1 }, 0)
        .fromTo('.l-near', { scale: 1, yPercent: 0 }, { scale: 1.32, yPercent: 6, duration: 1 }, 0)
        .fromTo('.names', { opacity: 0, scale: 0.92, y: 22 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.28)
        .fromTo('.frame', { scale: 1 }, { scale: 1.08, duration: 0.7, ease: 'power1.in' }, 0.3)
        .to('.hint', { opacity: 0, duration: 0.15 }, 0)
      st.current = tl.scrollTrigger
    })
    // desktop only: the whole window leans toward the cursor
    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const tilt = root.current.querySelector('.tilt')
      gsap.set(tilt, { transformPerspective: 1200 })
      const rx = gsap.quickTo(tilt, 'rotationX', { duration: 0.8 }), ry = gsap.quickTo(tilt, 'rotationY', { duration: 0.8 })
      const mv = (e) => { ry((e.clientX / innerWidth - 0.5) * 14); rx(-(e.clientY / innerHeight - 0.5) * 10) }
      addEventListener('pointermove', mv)
      return () => removeEventListener('pointermove', mv)
    })
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.shutter-l', { rotationY: -112 }); gsap.set('.shutter-r', { rotationY: 112 }); gsap.set('.names', { opacity: 1 }); gsap.set('.glow', { opacity: 1 })
    })
    return () => mm.revert()
  }, [])

  const openWindow = () => st.current && gsap.to(window, { scrollTo: st.current.end - 4, duration: 2.6, ease: 'power2.inOut' })

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden">
      <Mandala className="hero-mandala-a absolute inset-0 m-auto h-[150vmax] w-[150vmax] text-primary/15" />
      <Mandala className="hero-mandala-b absolute inset-0 m-auto h-[90vmax] w-[90vmax] text-secondary/30" />
      <div className="toran absolute inset-x-0 top-0 z-10 mx-auto w-full max-w-md"><Toran /></div>
      <Mandala className="float absolute left-[8%] top-[22%] h-14 w-14 text-gold/45" />
      <Mandala className="float absolute right-[8%] top-[26%] h-12 w-12 text-primary/60" />

      <div className="tilt preserve-3d absolute inset-0 flex items-center justify-center pb-10 pt-16">
        <div className="intro preserve-3d">
          <div className="frame preserve-3d relative aspect-[3/4.3] w-[min(86vw,48svh,24rem)] cursor-pointer" onClick={openWindow}>
            {/* what you see through the window */}
            <div className="scene absolute inset-0 overflow-hidden rounded-t-[999px] border-2 border-gold/80 bg-gradient-to-b from-[#1d0b3d] via-[#4a0f33] to-[#8a1c3a]">
              <div className="l-far absolute inset-0" style={{ backgroundImage: STARS }}>
                <div className="absolute right-[14%] top-[10%] h-12 w-12 rounded-full bg-gradient-to-br from-amber-100 to-amber-300 shadow-[0_0_40px_#fde68a]" />
              </div>
              <div className="glow absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 70%, rgba(251,191,36,.55), transparent 65%)' }} />
              <div className="l-mid absolute inset-0">
                <Mandala className="scene-mandala absolute inset-0 m-auto h-[130%] w-[130%] text-primary/30" />
                <HeroGarland className="absolute inset-x-0 bottom-0 h-24 w-full" />
              </div>
              <div className="names absolute inset-0 flex flex-col items-center justify-center px-6 pt-8 text-center">
                <p className="font-display text-sm text-gold">{t(blessing.line1)}</p>
                <h1 className="mt-4 font-display text-5xl leading-[1.1] gold-text">
                  <span className="block">{t(couple.groom)}</span>
                  <span className="my-1 block font-body text-lg text-foreground/80">{t(couple.weds)}</span>
                  <span className="block">{t(couple.bride)}</span>
                </h1>
                <p className="mt-5 text-xs text-foreground/80">{first.date.split('-').reverse().slice(0, 2).join('/')} – {last.date.split('-').reverse().join('/')}</p>
              </div>
              <div className="l-near absolute inset-x-0 bottom-0 flex items-end justify-between px-5 pb-4">
                <Mandala className="flame h-10 w-10 text-gold/80" />
                <Mandala className="flame h-10 w-10 text-gold/80" style={{ animationDelay: '.6s' }} />
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-t-[999px] ring-4 ring-amber-400/20" />
            <Shutter side="l" letter={initial(t(couple.groom))} />
            <Shutter side="r" letter={initial(t(couple.bride))} />
          </div>
        </div>
      </div>

      <button onClick={openWindow} className="hint absolute inset-x-0 bottom-6 z-20 mx-auto flex w-fit flex-col items-center text-sm text-gold">
        {t({ en: 'Swipe up or tap to open the window', hi: 'खिड़की खोलने के लिए ऊपर स्वाइप करें या छुएँ' })}
        <span className="hint-caret text-xl" aria-hidden>⌃</span>
      </button>
    </section>
  )
}

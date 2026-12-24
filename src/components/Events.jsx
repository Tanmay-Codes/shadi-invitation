import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { CalendarPlus, Clock, Download, MapPin, Shirt, X } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import GhudchadhiScene from '@/assets/svg/Ghudchadhi'
import MandapPhere from '@/assets/svg/MandapPhere'
import VarmalaScene from '@/assets/svg/Varmala'
import WeddingDoodle from '@/assets/svg/WeddingDoodle'
import { googleCalendarUrl, downloadIcs, formatDate, formatTime } from '@/lib/calendar'
import { cn } from '@/lib/utils'
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const pose = (depth, n, compact = false) => {
  const xStep = compact ? 3 : 7
  const yStep = compact ? 10 : 14
  return {
    x: depth * (depth % 2 ? xStep : -Math.max(2, xStep - 1)),
    y: depth * yStep,
    scale: 1 - Math.min(depth, 4) * 0.045,
    rotateZ: depth * (depth % 2 ? 2.2 : -1.8),
    rotateX: Math.min(depth, 4) * 3,
    autoAlpha: depth > n - 1 ? 0 : 1,
    zIndex: n - depth,
  }
}

function embedSrc(html) {
  return html?.match(/src=["']([^"']+)["']/i)?.[1] || ''
}

function MapModal({ ev, onClose }) {
  const { t } = useLang()
  const src = embedSrc(ev?.embeddedMap)
  useEffect(() => {
    if (!src) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [src, onClose])
  if (!ev || !src) return null
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={t(ev.venue)}>
      <button type="button" className="absolute inset-0 bg-black/70" aria-label={t({ en: 'Close map', hi: 'मानचित्र बंद करें' })} onClick={onClose} />
      <div className="relative z-[1] flex h-[min(78svh,560px)] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-[#fffaf0] shadow-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-[#7a1237]/15 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate font-display text-lg text-[#7a1237]">{t(ev.venue)}</p>
            <p className="truncate text-sm text-[#7a1237]/70">{t(ev.title)}</p>
          </div>
          <Button type="button" variant="outline" size="icon" className="h-11 w-11 shrink-0 border-[#7a1237]/30 text-[#5b0f2b]" onClick={onClose} aria-label={t({ en: 'Close map', hi: 'मानचित्र बंद करें' })}>
            <X size={20} />
          </Button>
        </div>
        <iframe
          title={t(ev.venue)}
          src={src}
          className="min-h-0 w-full flex-1 border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  )
}

function EventCard({ ev, couple, front, onOpenMap }) {
  const { t, lang } = useLang()
  const Scene = {
    ghudchaadi: GhudchadhiScene,
    varmala: VarmalaScene,
    mandap: MandapPhere,
  }[ev.id] || WeddingDoodle
  return (
    <article className={cn('deck-card wedding-paper', front ? 'pointer-events-auto' : 'pointer-events-none')}>
      <div className="event-card-content relative z-[1] flex h-full flex-col overflow-hidden">
        {/* Icon top-left; title centered on the same row so vertical space isn’t wasted */}
        <header className="relative">
          <span className="event-card-icon absolute left-0 top-0 z-[1] flex h-11 w-11 items-center justify-center rounded-full bg-[#7a1237] text-[1.65rem] ring-2 ring-[#e8c56a] sm:h-12 sm:w-12 sm:text-3xl" aria-hidden="true">{ev.icon}</span>
          <div className="mx-auto flex min-h-11 max-w-[calc(100%-5.5rem)] flex-col items-center justify-center text-center sm:min-h-12 sm:max-w-[calc(100%-6.5rem)]">
            <h3 className="font-display text-[1.4rem] leading-tight text-[#7a1237] sm:text-[1.65rem]">{t(ev.title)}</h3>
          </div>
          <div className="mt-1 text-center">
            <Badge className="border-[#c9a227]/70 bg-[#7a1237]/10 px-3 py-1 text-sm text-[#7a1237] sm:px-3.5 sm:py-1.5">{formatDate(ev.date, lang)}</Badge>
          </div>
        </header>

        <div className="event-card-scene mx-auto mt-1 w-full shrink-0 sm:mt-2">
          <Scene />
        </div>

        <blockquote className="event-quote mt-1 text-center text-base leading-snug sm:mt-2 sm:text-[1.05rem] sm:leading-relaxed">
          “{t(ev.quote)}”
        </blockquote>

        {/* Essentials only — large, scannable, no duplicate address (map button covers it) */}
        <ul className="mt-2 grid gap-2 text-center text-base leading-snug text-[#5b0f2b] sm:mt-3 sm:gap-2.5 sm:text-[1.05rem] sm:leading-relaxed">
          <li>
            <Clock size={20} className="mr-1.5 inline-block align-[-4px] text-[#b45309]" aria-hidden="true" />
            <span className="font-semibold">{formatTime(ev.start, lang)} – {formatTime(ev.end, lang)}</span>
          </li>
          <li>
            <MapPin size={20} className="mr-1.5 inline-block align-[-4px] text-[#b45309]" aria-hidden="true" />
            <span>{t(ev.venue)}</span>
          </li>
          <li className="text-[#7a1237]/85">
            <Shirt size={18} className="mr-1.5 inline-block align-[-3px] text-[#b45309]" aria-hidden="true" />
            <span>{t(ev.dress)}</span>
          </li>
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-center gap-2 pt-3">
          <Button asChild className="h-auto min-h-11 whitespace-normal px-3.5 py-2 text-base leading-snug">
            <a href={googleCalendarUrl(ev, t, couple)} target="_blank" rel="noreferrer">
              <CalendarPlus size={18} />
              {t({ en: 'Add to Calendar', hi: 'कैलेंडर में जोड़ें' })}
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-auto min-h-11 whitespace-normal border-[#7a1237]/40 bg-white/40 px-3.5 py-2 text-base leading-snug text-[#5b0f2b] hover:bg-[#7a1237]/10"
            onClick={() => onOpenMap?.(ev)}
          >
            <MapPin size={18} />
            {t({ en: 'Locate venue', hi: 'मानचित्र पर देखें' })}
          </Button>
        </div>
      </div>
    </article>
  )
}

export default function Events({ details }) {
  const { t, lang } = useLang()
  const root = useRef(null)
  const stageRef = useRef(null)
  const stRef = useRef(null)
  const dRef = useRef(1)
  const [active, setActive] = useState(0)
  const [mapEv, setMapEv] = useState(null)
  const evs = details.events

  useLayoutEffect(() => {
    const stage = stageRef.current
    const section = root.current
    if (!stage || !section) return
    let frame
    const chromeHeight = () => {
      let used = 0
      for (const el of section.children) {
        if (el === stage) continue
        const style = getComputedStyle(el)
        used += el.getBoundingClientRect().height
        used += parseFloat(style.marginTop) || 0
        used += parseFloat(style.marginBottom) || 0
      }
      const sectionStyle = getComputedStyle(section)
      used += parseFloat(sectionStyle.paddingTop) || 0
      used += parseFloat(sectionStyle.paddingBottom) || 0
      return used
    }
    const measure = () => {
      const contents = [...stage.querySelectorAll('.event-card-content')]
      const tallest = Math.max(0, ...contents.map((el) => el.scrollHeight))
      // Size the deck to content — never force an inner scroll; chrome leaves room on SE+
      const needed = Math.ceil(tallest + 36)
      const available = Math.max(300, Math.floor(window.innerHeight - chromeHeight() - 8))
      const height = `${Math.min(needed, available)}px`
      if (stage.style.height !== height) {
        stage.style.height = height
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => ScrollTrigger.refresh())
      }
    }
    measure()
    const ro = new ResizeObserver(measure)
    stage.querySelectorAll('.event-card-content').forEach((el) => ro.observe(el))
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(frame)
    }
  }, [evs.length, lang])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.deck-card')
      const n = cards.length
      const D = Math.max(1, n - 1)
      dRef.current = D
      let last = -1
      const compact = () => window.innerWidth < 400 || window.innerHeight < 720
      const exitX = (i) => (compact() ? (i % 2 ? 14 : -12) : (i % 2 ? 28 : -24))
      const exitY = () => (compact() ? -110 : -150)

      cards.forEach((c, i) => gsap.set(c, { ...pose(i, n, compact()), transformOrigin: '50% 92%' }))

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${Math.round(D * innerHeight * 0.55)}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            const k = Math.max(0, Math.min(n - 1, Math.round(s.progress * D)))
            if (k !== last) { last = k; setActive(k) }
          },
        },
      })
      stRef.current = tl.scrollTrigger

      cards.forEach((c, i) => {
        if (i === n - 1) return
        const t0 = i
        tl.to(c, { y: exitY(), x: exitX(i), rotateZ: i % 2 ? 10 : -12, rotateX: -22, scale: 0.97, duration: 0.42, ease: 'power2.in' }, t0)
        tl.set(c, { zIndex: 0 }, t0 + 0.42)
        tl.to(c, { ...pose(n - 1, n, compact()), duration: 0.38, ease: 'power2.out' }, t0 + 0.42)
        for (let j = i + 1; j < n; j++) {
          const depth = j - i - 1
          tl.to(cards[j], { ...pose(depth, n, compact()), duration: 0.7, ease: 'power2.inOut' }, t0)
        }
      })
      tl.to({}, { duration: 0.25 }, n - 1.1)
    }, root)
    return () => ctx.revert()
  }, [evs.length])

  const goTo = (i) => {
    const st = stRef.current
    if (!st) return
    gsap.to(window, { scrollTo: st.start + (i / dRef.current) * (st.end - st.start) + 2, duration: 0.9, ease: 'power2.inOut' })
  }

  return (
    <>
      <section id="events" ref={root} className="relative flex min-h-[100svh] max-h-[100svh] flex-col items-center justify-center overflow-x-clip px-3 pb-12 pt-4 sm:px-4 sm:pb-20 sm:pt-8">
        <h2 className="section-title w-full shrink-0 text-center font-display text-3xl sm:text-4xl">{t({ en: 'The Celebrations', hi: 'उत्सव कार्यक्रम' })}</h2>
        <p className="mb-2.5 mt-1 w-full shrink-0 text-center text-base text-muted-foreground sm:mb-5 sm:mt-2">
          {t({ en: 'Swipe up for the next celebration', hi: 'अगले उत्सव के लिए ऊपर स्वाइप करें' })}
        </p>
        <div ref={stageRef} className="deck relative w-full max-w-md min-h-0 shrink">
          {evs.map((ev, i) => <EventCard key={ev.id} ev={ev} couple={details.couple} front={i === active} onOpenMap={setMapEv} />)}
        </div>
        <div className="mt-3 flex shrink-0 items-center justify-center gap-2 sm:mt-5" role="tablist" aria-label={t({ en: 'Events', hi: 'कार्यक्रम' })}>
          {evs.map((e, i) => (
            <button
              key={e.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => goTo(i)}
              aria-label={`${t(e.title)} (${i + 1}/${evs.length})`}
              className={cn(
                'min-h-11 min-w-11 rounded-full transition-all',
                'flex items-center justify-center',
                i === active ? 'bg-primary/20' : 'bg-transparent',
              )}
            >
              <span className={cn('rounded-full transition-all', i === active ? 'h-2.5 w-7 bg-primary' : 'h-2.5 w-2.5 bg-primary/35')} />
            </button>
          ))}
        </div>
        <p className="mt-1 w-full shrink-0 text-center text-base text-muted-foreground sm:mt-2">
          {evs[active].icon} {t(evs[active].title)} · {active + 1}/{evs.length}
        </p>
      </section>
      <div className="px-5 pb-16 pt-8 text-center">
        <Button variant="outline" onClick={() => downloadIcs(evs, t, details.couple)}><Download size={16} />{t({ en: 'Save all events (.ics)', hi: 'सभी कार्यक्रम सेव करें (.ics)' })}</Button>
      </div>
      <MapModal ev={mapEv} onClose={() => setMapEv(null)} />
    </>
  )
}

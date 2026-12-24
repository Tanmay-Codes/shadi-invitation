import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { CalendarPlus, Clock, Download, MapPin, Shirt } from 'lucide-react'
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

const pose = (depth, n) => ({
  x: depth * (depth % 2 ? 7 : -6),
  y: depth * 14,
  scale: 1 - Math.min(depth, 4) * 0.045,
  rotateZ: depth * (depth % 2 ? 2.2 : -1.8),
  rotateX: Math.min(depth, 4) * 3,
  autoAlpha: depth > n - 1 ? 0 : 1,
  zIndex: n - depth,
})

function EventCard({ ev, couple, front }) {
  const { t, lang } = useLang()
  const Scene = {
    ghudchaadi: GhudchadhiScene,
    varmala: VarmalaScene,
    mandap: MandapPhere,
  }[ev.id] || WeddingDoodle
  return (
    <article className={cn('deck-card wedding-paper', front ? 'pointer-events-auto' : 'pointer-events-none')}>
      <div className="event-card-content relative z-[1] flex h-full flex-col">
        <header className="flex flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#7a1237] text-3xl ring-2 ring-[#e8c56a]" aria-hidden="true">{ev.icon}</span>
          <h3 className="mt-2 font-display text-[1.65rem] leading-snug text-[#7a1237]">{t(ev.title)}</h3>
          <Badge className="mt-2 border-[#c9a227]/70 bg-[#7a1237]/10 px-3.5 py-1.5 text-sm text-[#7a1237]">{formatDate(ev.date, lang)}</Badge>
        </header>
        <Scene />
        <blockquote className="event-quote text-center text-[1.05rem] leading-relaxed">“{t(ev.quote)}”</blockquote>
        <p className="mt-2 text-center text-base leading-relaxed text-[#7a1237]/80">{t(ev.description)}</p>
        <div className="mt-3 grid gap-2.5 text-center text-[1.05rem] leading-relaxed">
          <p className="text-[#5b0f2b]"><Clock size={20} className="mr-1.5 inline-block align-[-4px] text-[#b45309]" />{formatTime(ev.start, lang)} – {formatTime(ev.end, lang)}</p>
          <p>
            <MapPin size={20} className="mr-1.5 inline-block align-[-4px] text-[#b45309]" />
            <span>{t(ev.venue)}</span>
            <span className="mt-1 block text-base leading-relaxed text-[#7a1237]/75">{ev.address}</span>
          </p>
          <p className="text-base leading-relaxed text-[#7a1237]/80"><Shirt size={18} className="mr-1.5 inline-block align-[-3px] text-[#b45309]" />{t(ev.dress)}</p>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-center gap-2 pb-2 pt-4">
          <Button asChild className="h-auto min-h-11 whitespace-normal px-4 py-2 text-base leading-snug"><a href={googleCalendarUrl(ev, t, couple)} target="_blank" rel="noreferrer"><CalendarPlus size={18} />{t({ en: 'Add to Calendar', hi: 'कैलेंडर में जोड़ें' })}</a></Button>
          <Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal border-[#7a1237]/40 bg-white/40 px-4 py-2 text-base leading-snug text-[#5b0f2b] hover:bg-[#7a1237]/10"><a href={ev.mapUrl} target="_blank" rel="noreferrer"><MapPin size={18} />{t({ en: 'Locate venue', hi: 'मानचित्र पर देखें' })}</a></Button>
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
  const evs = details.events

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    let frame
    const measure = () => {
      const contents = [...stage.querySelectorAll('.event-card-content')]
      const tallest = Math.max(0, ...contents.map((el) => el.scrollHeight))
      const height = `${Math.max(440, Math.ceil(tallest + 56))}px`
      if (stage.style.height !== height) {
        stage.style.height = height
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => ScrollTrigger.refresh())
      }
    }
    measure()
    const ro = new ResizeObserver(measure)
    stage.querySelectorAll('.event-card-content').forEach((el) => ro.observe(el))
    return () => { ro.disconnect(); cancelAnimationFrame(frame) }
  }, [evs.length, lang])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.deck-card')
      const n = cards.length
      const D = Math.max(1, n - 1)
      dRef.current = D
      let last = -1

      cards.forEach((c, i) => gsap.set(c, { ...pose(i, n), transformOrigin: '50% 92%' }))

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
        tl.to(c, { y: -150, x: i % 2 ? 28 : -24, rotateZ: i % 2 ? 10 : -12, rotateX: -22, scale: 0.97, duration: 0.42, ease: 'power2.in' }, t0)
        tl.set(c, { zIndex: 0 }, t0 + 0.42)
        tl.to(c, { ...pose(n - 1, n), duration: 0.38, ease: 'power2.out' }, t0 + 0.42)
        for (let j = i + 1; j < n; j++) {
          const depth = j - i - 1
          tl.to(cards[j], { ...pose(depth, n), duration: 0.7, ease: 'power2.inOut' }, t0)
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
      <section id="events" ref={root} className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 pb-32 pt-8">
        <h2 className="section-title w-full text-center font-display text-4xl">{t({ en: 'The Celebrations', hi: 'उत्सव कार्यक्रम' })}</h2>
        <p className="mb-6 mt-2 w-full text-center text-base text-muted-foreground">{t({ en: 'Swipe up to flip through the cards', hi: 'कार्ड पलटने के लिए ऊपर स्वाइप करें' })}</p>
        <div ref={stageRef} className="deck relative w-[90vw] max-w-md">
          {evs.map((ev, i) => <EventCard key={ev.id} ev={ev} couple={details.couple} front={i === active} />)}
        </div>
        <div className="mt-6 flex items-center justify-center gap-1.5">
          {evs.map((e, i) => (
            <button key={e.id} onClick={() => goTo(i)} aria-label={t(e.title)} className={cn('h-2 rounded-full transition-all', i === active ? 'w-6 bg-primary' : 'w-2 bg-primary/30')} />
          ))}
        </div>
        <p className="mt-3 w-full text-center text-base text-muted-foreground">{evs[active].icon} {t(evs[active].title)} · {active + 1}/{evs.length}</p>
      </section>
      <div className="px-5 pb-16 pt-8 text-center">
        <Button variant="outline" onClick={() => downloadIcs(evs, t, details.couple)}><Download size={16} />{t({ en: 'Save all events (.ics)', hi: 'सभी कार्यक्रम सेव करें (.ics)' })}</Button>
      </div>
    </>
  )
}

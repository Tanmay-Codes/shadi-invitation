import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CalendarPlus, MapPin, X } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { googleCalendarUrl, formatTime } from '@/lib/calendar'
import { themeArt, illustrations } from '@/lib/assets'

gsap.registerPlugin(ScrollTrigger)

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
    <div className="rp-map" role="dialog" aria-modal="true" aria-label={t(ev.venue)}>
      <button type="button" className="absolute inset-0 bg-black/70" aria-label={t({ en: 'Close map', hi: 'मानचित्र बंद करें' })} onClick={onClose} />
      <div className="rp-map__panel">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3">
          <div className="min-w-0">
            <p className="truncate font-display text-lg text-[var(--maroon)]">{t(ev.venue)}</p>
            <p className="truncate text-sm text-[var(--ink-soft)]">{t(ev.title)}</p>
          </div>
          <button type="button" className="rp-btn rp-btn--ghost !min-h-11 !w-11 !rounded-full !p-0" onClick={onClose} aria-label={t({ en: 'Close map', hi: 'मानचित्र बंद करें' })}>
            <X size={20} />
          </button>
        </div>
        <iframe title={t(ev.venue)} src={src} className="min-h-0 w-full flex-1 border-0" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    </div>
  )
}

export default function Events({ details }) {
  const { t, lang } = useLang()
  const block = details.events
  const evs = block.list || block
  const [mapEv, setMapEv] = useState(null)

  const pinRef = useRef(null)
  const winRef = useRef(null)
  const railRef = useRef(null)

  useLayoutEffect(() => {
    const pin = pinRef.current
    const win = winRef.current
    const rail = railRef.current
    if (!pin || !win || !rail) return

    const ctx = gsap.context(() => {
      const travel = () => Math.max(1, rail.scrollHeight - win.clientHeight)

      // Pin the stage; scrub ONLY the cards rail (sky / top / bottom stay put)
      gsap.fromTo(
        rail,
        { y: 0 },
        {
          y: () => -travel(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${travel()}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.35,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
          },
        },
      )
    }, pin)

    const refresh = () => ScrollTrigger.refresh()
    const imgs = pin.querySelectorAll('img')
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener('load', refresh, { once: true })
    })
    const id = requestAnimationFrame(() => {
      refresh()
      requestAnimationFrame(refresh)
    })
    document.fonts?.ready?.then(refresh)

    return () => {
      cancelAnimationFrame(id)
      ctx.revert()
    }
  }, [evs.length, lang])

  return (
    <section className="rp-events" id="events">
      {/*
        Layer order (back → front):
        1) events-sky — full viewport
        2) events-top — exactly fitted over sky
        3) scrollable event cards (event-card.webp, one per event)
        4) events-bottom — final front plate
      */}
      <div className="rp-events__pin" ref={pinRef}>
        <img className="rp-events__sky" src={themeArt.eventsSky} alt="" draggable={false} />
        <img className="rp-events__top" src={themeArt.eventsTop} alt="" draggable={false} />

        <div className="rp-events__window" ref={winRef}>
          <div className="rp-events__rail" ref={railRef}>
            {/* Title scrolls with cards — starts centered in the viewport */}
            <header className="rp-events__intro">
              <h2 className="rp-heading rp-events__heading">
                {t(block.heading || { en: 'Wedding Festivities', hi: 'उत्सव कार्यक्रम' })}
              </h2>
              <p className="rp-events__hint">
                {t({ en: 'Swipe up for the next celebration', hi: 'अगले उत्सव के लिए ऊपर स्वाइप करें' })}
              </p>
            </header>

            <ul className="rp-events__list">
              {evs.map((ev) => {
                const art = illustrations[ev.illustration] || illustrations.wedding
                const d = new Date(`${ev.date}T${ev.start}:00`)
                const day = d.getDate()
                const month = d.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { month: 'short' })
                const year = d.getFullYear()
                const weekday = d.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'long' })
                return (
                  <li key={ev.id} className="rp-ev">
                    <article
                      className="rp-card"
                      style={{ backgroundImage: `url(${themeArt.eventCard})` }}
                    >
                      <div className="rp-card__body">
                        <div className="rp-card__head">
                          <img className="rp-card__pic" src={art} alt="" draggable={false} />
                          <p className="rp-card__stamp">
                            <span className="rp-card__day">{day}</span>
                            <span className="rp-card__my">
                              <span>{month}</span>
                              <span>{year}</span>
                            </span>
                          </p>
                          <h3 className="rp-card__name">{t(ev.title)}</h3>
                          <p className="rp-card__when">
                            <span>{weekday}</span>
                            <span className="rp-card__dot" aria-hidden="true" />
                            <span>{formatTime(ev.start, lang)}</span>
                          </p>
                        </div>
                        <p className="rp-card__place">
                          <span className="rp-card__venue">{t(ev.venue)}</span>
                        </p>
                        <div className="rp-card__actions">
                          <a className="rp-btn rp-btn--solid" href={googleCalendarUrl(ev, t, details.couple)} target="_blank" rel="noreferrer">
                            <CalendarPlus size={16} />
                            {t({ en: 'Add to Calendar', hi: 'कैलेंडर में जोड़ें' })}
                          </a>
                          <button type="button" className="rp-btn rp-btn--ghost" onClick={() => setMapEv(ev)}>
                            <MapPin size={16} />
                            {t({ en: 'Get Directions', hi: 'दिशा देखें' })}
                          </button>
                        </div>
                      </div>
                    </article>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <img className="rp-events__bottom" src={themeArt.eventsBottom} alt="" draggable={false} />
      </div>

      <MapModal ev={mapEv} onClose={() => setMapEv(null)} />
    </section>
  )
}

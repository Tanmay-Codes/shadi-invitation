import { useEffect, useMemo, useState } from 'react'
import { useLang } from '@/lib/i18n'
import { themeArt } from '@/lib/assets'
import ScratchDate from '@/components/ScratchDate'
import HeroPetals from '@/components/HeroPetals'

function useCountdown(targetIso) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return useMemo(() => {
    const diff = Math.max(0, new Date(targetIso).getTime() - now)
    const days = Math.floor(diff / 86400000)
    const hours = Math.floor((diff % 86400000) / 3600000)
    const mins = Math.floor((diff % 3600000) / 60000)
    const secs = Math.floor((diff % 60000) / 1000)
    return { days, hours, mins, secs }
  }, [now, targetIso])
}

export default function Hero({ details, enter = false }) {
  const { t, lang } = useLang()
  const { couple, blessing, invitation, events } = details
  const [cueGone, setCueGone] = useState(false)
  const wedding = (events.list || events).find((e) => e.id === 'wedding') || (events.list || events).at(-1)
  const target = `${wedding.date}T${wedding.start}:00+05:30`
  const count = useCountdown(target)
  const date = new Date(`${wedding.date}T${wedding.start}:00`)
  const weekday = date.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'long' })
  const monthYear = date.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { month: 'long', year: 'numeric' })
  const day = date.getDate()
  const time = date.toLocaleTimeString(lang === 'hi' ? 'hi-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })

  const pad = (n) => String(n).padStart(2, '0')

  useEffect(() => {
    if (cueGone) return
    const onScroll = () => {
      if ((document.scrollingElement?.scrollTop || window.scrollY) > 12) {
        setCueGone(true)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [cueGone])

  return (
    <section className={`rp-hero is-held ${enter ? 'is-open' : ''}`} aria-label={t({ en: 'Invitation', hi: 'निमंत्रण' })}>
      {/* back (sky) → content → front (arch/pillars) */}
      <div className="rp-hero__layer is-back" aria-hidden="true">
        <div className="rp-hero__pin">
          <img className="rp-hero__plate" src={themeArt.heroSky} alt="" draggable={false} />
          <HeroPetals />
        </div>
      </div>

      <div className="rp-hero__content">
        {/* First viewport: deity + names only */}
        <div className="rp-hero__lead">
          <div className="rp-hero__item rp-hero__deity relative" style={{ '--d': '120ms' }}>
            <span className="rp-hero__glow" aria-hidden="true" />
            <img className="rp-ganesh" src={themeArt.ganesh} alt={t({ en: 'Shri Ganesh', hi: 'श्री गणेश' })} />
          </div>
          <p className="rp-hero__item rp-hero__blessing" style={{ '--d': '270ms' }}>{t(blessing.line1)}</p>
          <p className="rp-hero__item rp-hero__intro" style={{ '--d': '420ms' }}>{t(invitation.heading)}</p>
          <h1 className="rp-hero__item rp-hero__names" style={{ '--d': '570ms' }}>
            <span className="rp-hero__name block">{t(couple.groom)}</span>
            <span className="rp-hero__amp block">{t(couple.weds)}</span>
            <span className="rp-hero__name block">{t(couple.bride)}</span>
          </h1>
        </div>

        {/* Second screen: sticky hold — content stays centered in the sky, then whole screen lifts */}
        <div className="rp-hero__dateblock">
          <div className="rp-hero__dateblock-pin">
            <p className="rp-hero__item rp-hero__save" style={{ '--d': '720ms' }}>{t(invitation.saveTheDate)}</p>
            <div className="rp-hero__item rp-hero__scratch-wrap" style={{ '--d': '860ms' }}>
              <ScratchDate weekday={weekday} day={day} monthYear={monthYear} time={time} />
            </div>
            <div className="rp-hero__item rp-count" style={{ '--d': '1000ms' }} role="timer" aria-live="off" aria-label={t({ en: 'Countdown', hi: 'उलटी गिनती' })}>
              {[
                [count.days, { en: 'Days', hi: 'दिन' }],
                [pad(count.hours), { en: 'Hours', hi: 'घंटे' }],
                [pad(count.mins), { en: 'Mins', hi: 'मिनट' }],
                [pad(count.secs), { en: 'Secs', hi: 'सेकंड' }],
              ].map(([value, label]) => (
                <div key={label.en} className="rp-count__cell">
                  <span className="rp-count__value">{value}</span>
                  <span className="rp-count__label">{t(label)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rp-hero__layer is-front" aria-hidden="true">
        <div className="rp-hero__pin">
          <img className="rp-hero__plate" src={themeArt.heroFront} alt="" draggable={false} />
        </div>
      </div>

      <p className={`rp-hero__cue ${cueGone ? 'is-gone' : ''}`} aria-hidden={cueGone}>
        {t({ en: 'Scroll down', hi: 'नीचे स्क्रॉल करें' })} ⌄
      </p>
    </section>
  )
}

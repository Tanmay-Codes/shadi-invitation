import { useCallback, useEffect, useState } from 'react'
import { useLang } from '@/lib/i18n'
import { themeArt } from '@/lib/assets'
import { StaticScrollLayout } from '@/components/layout'

const WISHES = {
  en: [
    'May your journey together be blessed and beautiful',
    'Wishing you endless adventure and many sweet memories together',
    'May love light every path you walk as one',
    'A lifetime of laughter, warmth and togetherness',
    'May your home always be filled with joy and light',
    'Two hearts, one promise — forever and always',
    'May every sunrise bring you closer in love',
    'Blessings for a marriage as radiant as this night sky',
  ],
  hi: [
    'आपकी जोड़ी सदा खुशियों और आशीर्वाद से भरी रहे',
    'आपके नए जीवन में प्रेम, शांति और उमंग बनी रहे',
    'यह रिश्ता जीवन भर मधुर और मजबूत बना रहे',
    'आपके घर में सदा दीप जले और खुशियाँ छाई रहें',
    'साथ की हर राह पर प्यार और हँसी साथ रहे',
    'दो दिल, एक वादा — सदा और हमेशा के लिए',
    'हर सुबह आपके प्रेम को और गहरा करती रहे',
    'आपका संसार आकाश के दीपों सा उज्ज्वल रहे',
  ],
}

function pickWish(lang) {
  const pool = WISHES[lang] || WISHES.en
  return pool[Math.floor(Math.random() * pool.length)]
}

export default function Footer({ details }) {
  const { t, lang } = useLang()
  const f = details.footer
  const couple = details.couple
  const [lanterns, setLanterns] = useState([])
  const [meteorRun, setMeteorRun] = useState(0)

  useEffect(() => {
    const footer = document.getElementById('thank-you')
    if (!footer) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setMeteorRun((run) => run + 1)
    }, { threshold: 0.15 })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  const releaseLantern = useCallback(() => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    const next = {
      id,
      wish: pickWish(lang),
      left: 28 + Math.random() * 44,
      dx: (Math.random() * 8 - 4).toFixed(1),
      dur: (22 + Math.random() * 6).toFixed(2),
      scale: (0.88 + Math.random() * 0.22).toFixed(2),
    }
    setLanterns((list) => [...list.slice(-4), next])
    window.setTimeout(() => {
      setLanterns((list) => list.filter((l) => l.id !== id))
    }, (Number(next.dur) + 0.4) * 1000)
  }, [lang])

  return (
    <StaticScrollLayout
      id="thank-you"
      as="footer"
      className="rp-footer"
      background={themeArt.footerSky}
      front={themeArt.footerFront}
    >
      <div className="rp-footer__meteors" aria-hidden="true">
        <i />
        <i />
        {meteorRun > 0 && <i key={meteorRun} className="rp-footer__meteor-drop" />}
      </div>
      <div className="rp-footer__inner">
        <h2 className="rp-footer__heading">
          {t(f.heading || { en: 'Thank You', hi: 'धन्यवाद' })}
        </h2>
        <p className="rp-footer__message">{t(f.message)}</p>

        <p className="rp-footer__signoff">{t({ en: 'With love,', hi: 'सप्रेम,' })}</p>
        <p className="rp-footer__signed">
          {t(couple.groom)} & {t(couple.bride)}
        </p>
        {f.hashtag && <p className="rp-footer__hash">{f.hashtag}</p>}

        <button type="button" className="rp-footer__wish" onClick={releaseLantern}>
          <span className="rp-footer__wish-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 2.5v1.6M8.4 5.2h7.2l1.6 2.2c1.3 1.9 1.6 4.6.9 7.4l-.9 3.4H6.8l-.9-3.4c-.7-2.8-.4-5.5.9-7.4l1.6-2.2Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M7.6 18.2h8.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path className="rp-footer__wish-flame" d="M12 15.4c-1 0-1.6-.8-1.6-1.6 0-1.1 1.6-2.4 1.6-2.4s1.6 1.3 1.6 2.4c0 .8-.6 1.6-1.6 1.6Z" />
            </svg>
          </span>
          <span className="rp-footer__wish-text">
            {t({ en: 'Send a Wish Lantern', hi: 'शुभकामना दीप भेजें' })}
          </span>
        </button>

        {(f.contacts || []).length > 0 && (
          <div className="rp-footer__contacts">
            {(f.contacts || []).map((c) => (
              <a key={c.phone} className="rp-footer__link" href={`tel:${c.phone}`}>
                {t(c.name)} · {c.phone}
              </a>
            ))}
          </div>
        )}
      </div>

      <span className="rp-footer__lanterns" aria-hidden="true">
        {lanterns.map((l) => (
          <span
            key={l.id}
            className="rp-lantern"
            style={{
              left: `${l.left}%`,
              '--dx': l.dx,
              '--dur': `${l.dur}s`,
              '--s': l.scale,
            }}
          >
            <span className="rp-lantern__sway">
              <span className="rp-lantern__glow" />
              <img
                className="rp-lantern__art"
                src={themeArt.footerLantern}
                alt=""
                draggable={false}
                decoding="async"
              />
              <span className="rp-lantern__wish">{l.wish}</span>
            </span>
          </span>
        ))}
      </span>
    </StaticScrollLayout>
  )
}

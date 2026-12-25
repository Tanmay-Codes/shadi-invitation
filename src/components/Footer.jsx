import { useLang } from '@/lib/i18n'
import { themeArt } from '@/lib/assets'

export default function Footer({ details }) {
  const { t } = useLang()
  const f = details.footer
  return (
    <footer className="rp-footer">
      <img className="rp-footer__sky" src={themeArt.footerSky} alt="" draggable={false} />
      <img className="rp-footer__front" src={themeArt.footerFront} alt="" draggable={false} />
      <div className="rp-footer__inner">
        <h2 className="rp-heading">{t(f.heading || { en: 'Thank You', hi: 'धन्यवाद' })}</h2>
        <p className="mt-3 text-[var(--ink)]">{t(f.message)}</p>
        <p className="rp-footer__hash">{f.hashtag}</p>
        <div className="mt-5 grid gap-2 text-sm text-[var(--ink-soft)]">
          {(f.contacts || []).map((c) => (
            <a key={c.phone} className="underline decoration-[var(--gold)] underline-offset-4" href={`tel:${c.phone}`}>
              {t(c.name)} · {c.phone}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

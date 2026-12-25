import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { themeArt, resolveMomentSrc } from '@/lib/assets'
import { cn } from '@/lib/utils'

export default function Moments({ details }) {
  const { t } = useLang()
  const block = details.moments
  const photos = (block?.photos || []).map((p) => ({
    ...p,
    src: resolveMomentSrc(p.id),
  })).filter((p) => p.src)
  const [i, setI] = useState(0)
  if (!photos.length) return null

  const prev = () => setI((n) => (n - 1 + photos.length) % photos.length)
  const next = () => setI((n) => (n + 1) % photos.length)
  const current = photos[i]

  return (
    <section className="rp-section" id="moments">
      <img className="rp-art" src={themeArt.galleryBg} alt="" draggable={false} />
      <div className="rp-section__inner">
        <h2 className="rp-heading">{t(block.heading)}</h2>
        <p className="rp-sub mt-2">{t(block.subheading)}</p>

        <div className="rp-moments__frame">
          <img className="rp-moments__img" src={current.src} alt={t(current.alt)} draggable={false} />
        </div>

        <div className="rp-moments__nav">
          <button type="button" className="rp-btn rp-btn--ghost !min-h-11 !w-11 !rounded-full !p-0" onClick={prev} aria-label={t({ en: 'Previous photo', hi: 'पिछली तस्वीर' })}>
            <ChevronLeft size={20} />
          </button>
          {photos.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              aria-label={t({ en: `Show photo ${idx + 1}`, hi: `तस्वीर ${idx + 1}` })}
              aria-current={idx === i ? 'true' : undefined}
              className={cn('rp-moments__dot', idx === i && 'is-on')}
              onClick={() => setI(idx)}
            />
          ))}
          <button type="button" className="rp-btn rp-btn--ghost !min-h-11 !w-11 !rounded-full !p-0" onClick={next} aria-label={t({ en: 'Next photo', hi: 'अगली तस्वीर' })}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}

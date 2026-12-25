import { useCallback, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { themeArt, resolveMomentSrc } from '@/lib/assets'
import { StaticScrollLayout } from '@/components/layout'
import { cn } from '@/lib/utils'
import photo1 from '@/assets/moments/DSC_8048.JPG'
import photo2 from '@/assets/moments/DSC_8423.JPG'
import photo3 from '@/assets/moments/DSC_8834.JPG'
import photo4 from '@/assets/moments/DSC_2390.JPG'
import photo5 from '@/assets/moments/DSC_9415.JPG'

const STACK = 3
const FLIP_MS = 420
const PHOTO_OVERRIDES = {
  'photo-1': photo1,
  'photo-2': photo2,
  'photo-3': photo3,
  'photo-4': photo4,
  'photo-5': photo5,
}

export default function Moments({ details }) {
  const { t } = useLang()
  const block = details.moments
  const photos = (block?.photos || [])
    .map((p) => ({ ...p, src: PHOTO_OVERRIDES[p.id] || resolveMomentSrc(p.id) }))
    .filter((p) => p.src)
  const [i, setI] = useState(0)
  const [anim, setAnim] = useState(null) // 'next' | 'prev' | null
  const lock = useRef(false)

  const flipTo = useCallback((nextIndex, dir) => {
    if (lock.current || photos.length < 2) return
    if (nextIndex === i) return
    lock.current = true
    setAnim(dir)
    window.setTimeout(() => {
      setI(nextIndex)
      setAnim(null)
      lock.current = false
    }, FLIP_MS)
  }, [i, photos.length])

  const prev = () => flipTo((i - 1 + photos.length) % photos.length, 'prev')
  const next = () => flipTo((i + 1) % photos.length, 'next')

  if (!photos.length) return null

  const stack = Array.from({ length: Math.min(STACK, photos.length) }, (_, s) => ({
    ...photos[(i + s) % photos.length],
    stackIndex: s,
  }))

  return (
    <StaticScrollLayout
      id="moments"
      className="rp-moments"
      background={themeArt.galleryBg}
    >
      <div className="rp-moments__stage">
        <header className="rp-moments__head">
          <h2 className="rp-moments__title">{t(block.heading)}</h2>
          <p className="rp-moments__sub">{t(block.subheading)}</p>
        </header>

        <div className={cn('rp-moments__deck', anim && `is-${anim}`)} aria-live="polite">
          {[...stack].reverse().map((photo) => (
            <article
              key={`${photo.id}-${photo.stackIndex}`}
              className={cn(
                'rp-moments__polaroid',
                `is-depth-${photo.stackIndex}`,
                anim === 'next' && photo.stackIndex === 0 && 'is-exit-back',
                anim === 'prev' && photo.stackIndex === 0 && 'is-exit-front',
              )}
            >
              <span className="rp-moments__pin" aria-hidden="true" />
              <img
                className="rp-moments__photo"
                src={photo.src}
                alt={photo.stackIndex === 0 ? t(photo.alt) : ''}
                draggable={false}
              />
            </article>
          ))}
        </div>

        <button
          type="button"
          className="rp-moments__arrow is-prev"
          onClick={prev}
          aria-label={t({ en: 'Previous photo', hi: 'पिछली तस्वीर' })}
        >
          <ChevronLeft size={22} strokeWidth={2.25} />
        </button>
        <button
          type="button"
          className="rp-moments__arrow is-next"
          onClick={next}
          aria-label={t({ en: 'Next photo', hi: 'अगली तस्वीर' })}
        >
          <ChevronRight size={22} strokeWidth={2.25} />
        </button>

        <div className="rp-moments__dots" role="tablist" aria-label={t({ en: 'Photos', hi: 'तस्वीरें' })}>
          {photos.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-label={t({ en: `Show photo ${idx + 1}`, hi: `तस्वीर ${idx + 1}` })}
              aria-current={idx === i ? 'true' : undefined}
              className={cn('rp-moments__dot', idx === i && 'is-on')}
              onClick={() => flipTo(idx, idx > i ? 'next' : 'prev')}
            />
          ))}
        </div>
      </div>
    </StaticScrollLayout>
  )
}

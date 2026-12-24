import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang } from '@/lib/i18n'
import { Card } from '@/components/ui/card'
import Mandala from '@/assets/svg/Mandala'
gsap.registerPlugin(ScrollTrigger)

export default function Invitation({ details }) {
  const { t } = useLang()
  const root = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.inv-mandala', { yPercent: -12, rotation: 12, ease: 'none', scrollTrigger: { trigger: root.current, scrub: 1.2, start: 'top bottom', end: 'bottom top' } })
      gsap.from('.inv-card', { y: 22, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: '.inv-grid', start: 'top 85%' } })
      gsap.from('.inv-text', { y: 22, opacity: 0, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: '.inv-text', start: 'top 88%' } })
    }, root)
    return () => ctx.revert()
  }, [])
  const { invitation, inviters } = details
  return (
    <section ref={root} className="relative overflow-hidden px-5 py-24">
      <Mandala className="inv-mandala absolute -right-40 top-10 h-[480px] w-[480px] text-primary/15" />
      <div className="relative mx-auto max-w-md">
        <div className="inv-text text-center">
          <h2 className="section-title font-display text-4xl">{t(invitation.heading)}</h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground/90">{t(invitation.body)}</p>
          {t(invitation.extra) && <p className="mt-5 rounded-2xl border border-gold/35 p-4 text-sm italic text-muted-foreground">{t(invitation.extra)}</p>}
        </div>
        <h3 className="mt-16 text-center font-display text-2xl text-gold">{t(inviters.heading)}</h3>
        <div className="inv-grid mt-6 grid gap-4">
          {inviters.list.map((p, i) => (
            <Card key={i} className="inv-card glass p-5 text-center">
              <p className="text-base text-primary">{t(p.role)}</p>
              <p className="mt-2 font-display text-xl leading-snug">{t(p.names)}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

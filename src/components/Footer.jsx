import { Phone } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import Mandala from '@/assets/svg/Mandala'
export default function Footer({ details }) {
  const { t } = useLang()
  const f = details.footer
  return (
    <footer className="relative overflow-hidden px-5 pb-32 pt-16 text-center">
      <Mandala className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 text-primary/10" />
      <div className="relative">
        <p className="section-title font-display text-2xl">{t(f.message)}</p>
        <p className="mt-3 text-primary">{f.hashtag}</p>
        <div className="mt-6 flex flex-col items-center gap-2 text-sm text-muted-foreground">
          {f.contacts.map((c, i) => <a key={i} href={`tel:${c.phone}`} className="inline-flex items-center gap-2"><Phone size={14} />{t(c.name)} · {c.phone}</a>)}
        </div>
        <Mandala className="mx-auto mt-8 h-12 w-12 text-gold/80" />
      </div>
    </footer>
  )
}

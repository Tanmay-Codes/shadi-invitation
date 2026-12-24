import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Minus, Plus, Send } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { Input, Textarea } from '@/components/ui/input'
import { burst } from './Petals'
import { cn } from '@/lib/utils'
import Mandala from '@/assets/svg/Mandala'

export default function Rsvp({ details }) {
  const { t } = useLang()
  const r = details.rsvp
  const [attending, setAttending] = useState(null)
  const [name, setName] = useState('')
  const [guests, setGuests] = useState(1)
  const [picked, setPicked] = useState(details.events.map((e) => e.id))
  const [note, setNote] = useState('')
  const [done, setDone] = useState(false)
  const guestRef = useRef(null)
  const doneRef = useRef(null)

  const choose = (yes, e) => {
    setAttending(yes)
    if (!yes) return
    const b = e.currentTarget.getBoundingClientRect()
    burst(b.left + b.width / 2, b.top + b.height / 2, 28)
  }
  const bump = (d) => {
    setGuests((g) => Math.min(r.maxGuests, Math.max(1, g + d)))
    if (!guestRef.current) return
    gsap.fromTo(guestRef.current, { y: -4, opacity: 0.55 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' })
  }
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  useEffect(() => {
    if (!done || !doneRef.current) return
    gsap.fromTo(doneRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' })
  }, [done])

  const message = () => {
    const evs = details.events.filter((e) => picked.includes(e.id)).map((e) => t(e.title)).join(', ')
    return attending
      ? `🎉 ${name} — ${t({ en: 'Joyfully accepting!', hi: 'सहर्ष स्वीकार!' })}\n${t({ en: 'Guests', hi: 'मेहमान' })}: ${guests}\n${t({ en: 'Events', hi: 'कार्यक्रम' })}: ${evs}\n${note}`
      : `🙏 ${name} — ${t({ en: 'Sorry, we cannot make it. Sending our blessings.', hi: 'क्षमा करें, हम नहीं आ पाएँगे। हमारी शुभकामनाएँ।' })}\n${note}`
  }
  const submit = (e) => {
    if (!name.trim() || attending === null) return
    localStorage.setItem('rsvp', JSON.stringify({ name, attending, guests, picked, note }))
    const b = e.currentTarget.getBoundingClientRect()
    burst(b.left + b.width / 2, b.top, 70)
    setDone(true)
  }
  const wa = `https://wa.me/${r.whatsappNumber}?text=${encodeURIComponent(message())}`
  const mail = `mailto:${r.email}?subject=${encodeURIComponent('RSVP — ' + name)}&body=${encodeURIComponent(message())}`

  return (
    <section id="rsvp" className="relative px-5 py-20">
      <div className="mx-auto max-w-md rounded-[2rem] border border-primary/40 bg-gradient-to-b from-[#3b0d2c]/90 to-[#1b0614]/90 p-6 shadow-[0_0_60px_hsl(var(--secondary)/0.25)]">
        <h2 className="section-title text-center font-display text-3xl">{t(r.heading)}</h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">{t(r.subheading)}</p>

        {!done ? (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-3">
              {[[true, '🎉', { en: 'Yes, we\'ll be there!', hi: 'हाँ, हम आएँगे!' }], [false, '🙏', { en: 'Sending blessings', hi: 'आशीर्वाद भेज रहे हैं' }]].map(([yes, emoji, label]) => (
                <button key={String(yes)} onClick={(e) => choose(yes, e)} className={cn('rounded-2xl border p-4 text-center transition-colors', attending === yes ? 'border-primary bg-primary/20 ring-2 ring-primary' : 'border-input bg-background/40')}>
                  <div className="text-4xl">{emoji}</div><div className="mt-1 text-sm font-semibold">{t(label)}</div>
                </button>
              ))}
            </div>

            <Input placeholder={t({ en: 'Your name', hi: 'आपका नाम' })} value={name} onChange={(e) => setName(e.target.value)} />

            {attending && (
              <>
                <div className="flex items-center justify-between rounded-2xl border border-input bg-background/40 p-3">
                  <span className="text-sm">{t({ en: 'How many will join?', hi: 'कितने लोग आएँगे?' })}</span>
                  <div className="flex items-center gap-3">
                    <Button size="icon" variant="outline" onClick={() => bump(-1)} aria-label="less"><Minus size={16} /></Button>
                    <span ref={guestRef} className="w-6 text-center font-display text-2xl">{guests}</span>
                    <Button size="icon" variant="outline" onClick={() => bump(1)} aria-label="more"><Plus size={16} /></Button>
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-sm">{t({ en: 'Which functions will you attend?', hi: 'आप किन कार्यक्रमों में आएँगे?' })}</p>
                  <div className="flex flex-wrap gap-2">
                    {details.events.map((e) => (
                      <button key={e.id} onClick={() => toggle(e.id)} className={cn('rounded-full border px-3 py-1.5 text-sm transition-all active:scale-90', picked.includes(e.id) ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-background/40')}>{e.icon} {t(e.title)}</button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <Textarea placeholder={t({ en: 'Leave a blessing or a message for the couple…', hi: 'नवदंपति के लिए आशीर्वाद या संदेश लिखें…' })} value={note} onChange={(e) => setNote(e.target.value)} />
            <Button size="lg" className="w-full" onClick={submit} disabled={!name.trim() || attending === null}>🌸 {t({ en: 'Shower the flowers', hi: 'फूल बरसाइए' })}</Button>
            <p className="text-center text-xs text-muted-foreground">{t(r.deadline)}</p>
          </div>
        ) : (
          <div ref={doneRef} className="mt-6 space-y-4 text-center">
            <Mandala className="mx-auto h-16 w-16 text-gold" />
            <p className="font-display text-2xl">{t({ en: 'Dhanyavaad,', hi: 'धन्यवाद,' })} {name}!</p>
            <p className="text-sm text-muted-foreground">{t({ en: 'One last step — send your reply to the family:', hi: 'बस एक आख़िरी कदम — परिवार को अपना उत्तर भेजिए:' })}</p>
            <Button asChild size="lg" className="w-full"><a href={wa} target="_blank" rel="noreferrer"><Send size={18} />WhatsApp</a></Button>
            <Button asChild variant="outline" className="w-full"><a href={mail}>{t({ en: 'Send by email', hi: 'ईमेल से भेजें' })}</a></Button>
            <button className="text-xs underline text-muted-foreground" onClick={() => setDone(false)}>{t({ en: 'Edit my reply', hi: 'उत्तर बदलें' })}</button>
          </div>
        )}
      </div>
    </section>
  )
}

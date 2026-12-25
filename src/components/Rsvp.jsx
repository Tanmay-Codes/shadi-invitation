import { useState } from 'react'
import { useLang } from '@/lib/i18n'
import { themeArt } from '@/lib/assets'
import { cn } from '@/lib/utils'

export default function Rsvp({ details }) {
  const { t } = useLang()
  const r = details.rsvp
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [reply, setReply] = useState('yes')

  const send = () => {
    const text = [
      reply === 'yes' ? `🎉 ${name} — ${t(r.accept)}` : `🙏 ${name} — ${t(r.decline)}`,
      phone && `${t({ en: 'Phone', hi: 'फ़ोन' })}: ${phone}`,
      note,
    ].filter(Boolean).join('\n')
    const wa = r.whatsappNumber?.replace(/\D/g, '')
    if (wa) window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <section className="rp-section rp-rsvp" id="rsvp">
      <img className="rp-art" src={themeArt.rsvpSky} alt="" draggable={false} />
      <img className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] w-full opacity-90" src={themeArt.rsvpFront} alt="" draggable={false} />

      <div className="rp-section__inner relative z-[2]">
        <div className="rp-scroll">
          <img className="rp-scroll__top" src={themeArt.rsvpScrollTop} alt="" draggable={false} />
          <div className="rp-scroll__paper">
            <h2 className="rp-heading">{t(r.heading)}</h2>
            <p className="rp-sub mt-2">{t(r.subheading)}</p>

            <label className="mt-5 block text-sm text-[var(--ink-soft)]" htmlFor="rsvp-name">{t({ en: 'Your name', hi: 'आपका नाम' })}</label>
            <input id="rsvp-name" className="rp-field mt-1" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} placeholder={t({ en: 'Your name', hi: 'आपका नाम' })} />
            <p className="mt-1 text-right text-xs text-[var(--ink-soft)]">{name.length}/80</p>

            <label className="mt-2 block text-sm text-[var(--ink-soft)]" htmlFor="rsvp-phone">{t({ en: 'Phone number', hi: 'फ़ोन नंबर' })}</label>
            <input id="rsvp-phone" className="rp-field mt-1" inputMode="tel" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="98765XXXXX" />
            <p className="mt-1 text-right text-xs text-[var(--ink-soft)]">{phone.length}/10</p>

            <div className="mt-3 flex gap-2">
              <button type="button" className={cn('rp-choice', reply === 'yes' && 'is-on')} onClick={() => setReply('yes')}>{t(r.accept)}</button>
              <button type="button" className={cn('rp-choice', reply === 'no' && 'is-on')} onClick={() => setReply('no')}>{t(r.decline)}</button>
            </div>

            <label className="mt-4 block text-sm text-[var(--ink-soft)]" htmlFor="rsvp-note">{t({ en: 'Message (optional)', hi: 'संदेश (वैकल्पिक)' })}</label>
            <textarea id="rsvp-note" className="rp-field mt-1 min-h-[6rem] resize-y" maxLength={600} value={note} onChange={(e) => setNote(e.target.value)} />
            <p className="mt-1 text-right text-xs text-[var(--ink-soft)]">{note.length}/600</p>

            <button type="button" className="rp-btn rp-btn--solid mt-4 w-full" disabled={!name.trim()} onClick={send}>
              {t({ en: 'Send Reply', hi: 'उत्तर भेजें' })}
            </button>
          </div>
          <img className="rp-scroll__bottom" src={themeArt.rsvpScrollBottom} alt="" draggable={false} />
        </div>
      </div>
    </section>
  )
}

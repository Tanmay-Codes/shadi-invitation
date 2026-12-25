import { useState } from 'react'
import { useLang } from '@/lib/i18n'
import { themeArt } from '@/lib/assets'
import { DesignScrollLayout } from '@/components/layout'
import { cn } from '@/lib/utils'

export default function Rsvp({ details }) {
  const { t } = useLang()
  const r = details.rsvp
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [reply, setReply] = useState('yes')

  const send = () => {
    const fatherContact = details.footer?.contacts?.find((contact) =>
      contact.name?.en?.toLowerCase().includes("groom's father"),
    )
    const recipient = (fatherContact?.phone || r.whatsappNumber || '').replace(/\D/g, '')
    const couple = details.couple
    const heading = `${t({ en: 'Wedding RSVP', hi: 'विवाह उत्तर' })} — ${t(couple.groom)} & ${t(couple.bride)}`
    const fields = [
      `${t({ en: 'Name', hi: 'नाम' })}: ${name.trim()}`,
      `${t({ en: 'Attendance', hi: 'उपस्थिति' })}: ${t(reply === 'yes' ? r.accept : r.decline)}`,
      phone && `${t({ en: 'Phone', hi: 'फ़ोन' })}: ${phone}`,
      note.trim() && `${t({ en: 'Message', hi: 'संदेश' })}: ${note.trim()}`,
    ].filter(Boolean).join('\n')
    const text = `${heading}\n\n${fields}`
    if (recipient) {
      window.open(`https://wa.me/${recipient}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <DesignScrollLayout
      id="rsvp"
      className="rp-rsvp"
      mode="pin"
      scrub={true}
      sky={themeArt.rsvpSky}
      front={themeArt.rsvpFront}
      windowClassName="rp-rsvp__window"
      aria-label={t({ en: 'RSVP', hi: 'आर एस वी पी' })}
    >
      {/* Continuous scroll: top rod → paper + form → bottom rod */}
      <div className="rp-scroll">
        <img
          className="rp-scroll__top"
          src={themeArt.rsvpScrollTop}
          alt=""
          draggable={false}
        />
        <div
          className="rp-scroll__paper"
          style={{ backgroundImage: `url(${themeArt.rsvpPaper})` }}
        >
          <h2 className="rp-heading rp-rsvp__heading">{t(r.heading)}</h2>
          <p className="rp-sub rp-rsvp__sub">{t(r.subheading)}</p>

          <label className="rp-rsvp__label" htmlFor="rsvp-name">
            {t({ en: 'Your name', hi: 'आपका नाम' })}
          </label>
          <input
            id="rsvp-name"
            className="rp-field"
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t({ en: 'Your name', hi: 'आपका नाम' })}
          />
          <p className="rp-rsvp__count">{name.length}/80</p>

          <label className="rp-rsvp__label" htmlFor="rsvp-phone">
            {t({ en: 'Phone number', hi: 'फ़ोन नंबर' })}
          </label>
          <input
            id="rsvp-phone"
            className="rp-field"
            inputMode="tel"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            placeholder="98765XXXXX"
          />
          <p className="rp-rsvp__count">{phone.length}/10</p>

          <div className="rp-rsvp__choices">
            <button
              type="button"
              className={cn('rp-choice', reply === 'yes' && 'is-on')}
              onClick={() => setReply('yes')}
            >
              {t(r.accept)}
            </button>
            <button
              type="button"
              className={cn('rp-choice', reply === 'no' && 'is-on')}
              onClick={() => setReply('no')}
            >
              {t(r.decline)}
            </button>
          </div>

          <label className="rp-rsvp__label" htmlFor="rsvp-note">
            {t({ en: 'Message (optional)', hi: 'संदेश (वैकल्पिक)' })}
          </label>
          <textarea
            id="rsvp-note"
            className="rp-field rp-field--area"
            maxLength={600}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <p className="rp-rsvp__count">{note.length}/600</p>

          <button
            type="button"
            className="rp-btn rp-btn--solid rp-rsvp__send"
            disabled={!name.trim()}
            onClick={send}
          >
            {t({ en: 'Send Reply', hi: 'उत्तर भेजें' })}
          </button>
        </div>
        <img
          className="rp-scroll__bottom mt-20"
          src={themeArt.rsvpScrollBottom}
          alt=""
          draggable={false}
        />
      </div>
    </DesignScrollLayout>
  )
}

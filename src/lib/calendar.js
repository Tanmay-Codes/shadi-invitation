const stamp = (date, time) => `${date.replaceAll('-', '')}T${time.replace(':', '')}00`

export function googleCalendarUrl(ev, t, couple) {
  const title = `${t(ev.title)} — ${t(couple.groom)} ${t(couple.weds)} ${t(couple.bride)}`
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${stamp(ev.date, ev.start)}/${stamp(ev.date, ev.end)}`,
    details: `${t(ev.description)}\nDress: ${t(ev.dress)}`,
    location: `${t(ev.venue)}, ${ev.address}`,
    ctz: 'Asia/Kolkata',
  })
  return `https://calendar.google.com/calendar/render?${p.toString()}`
}

export function downloadIcs(events, t, couple) {
  const esc = (s) => String(s).replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n')
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN']
  events.forEach((ev) => {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${ev.id}-${ev.date}@wedding-invite`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART;TZID=Asia/Kolkata:${stamp(ev.date, ev.start)}`,
      `DTEND;TZID=Asia/Kolkata:${stamp(ev.date, ev.end)}`,
      `SUMMARY:${esc(`${t(ev.title)} — ${t(couple.groom)} ${t(couple.weds)} ${t(couple.bride)}`)}`,
      `LOCATION:${esc(`${t(ev.venue)}, ${ev.address}`)}`,
      `DESCRIPTION:${esc(t(ev.description))}`,
      'END:VEVENT'
    )
  })
  lines.push('END:VCALENDAR')
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'wedding-events.ics'
  a.click()
  URL.revokeObjectURL(a.href)
}

export function formatDate(date, lang) {
  const d = new Date(`${date}T00:00:00`)
  return d.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}
export function formatTime(time, lang) {
  const [h, m] = time.split(':').map(Number)
  const d = new Date(2000, 0, 1, h, m)
  return d.toLocaleTimeString(lang === 'hi' ? 'hi-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })
}

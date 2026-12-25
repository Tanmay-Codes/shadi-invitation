import { useEffect, useMemo, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import details from '@details'
import { LangContext, makeT } from '@/lib/i18n'
import musicTrack from '@/assets/music/music-1.mp3'
import IntroDoor from '@/components/IntroDoor'
import Hero from '@/components/Hero'
import Families from '@/components/Families'
import Events from '@/components/Events'
import Moments from '@/components/Moments'
import Rsvp from '@/components/Rsvp'
import Footer from '@/components/Footer'
import { AppLayout } from '@/components/layout'
import { cn } from '@/lib/utils'

export default function AppShell() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'hi')
  const [inviteReady, setInviteReady] = useState(false) // mounted under door
  const [contentEnter, setContentEnter] = useState(false) // synced fade/zoom with door
  const [introGone, setIntroGone] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const audioRef = useRef(null)
  const t = useMemo(() => makeT(lang), [lang])

  const startMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.35
    audio.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false))
  }

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) startMusic()
    else {
      audio.pause()
      setMusicPlaying(false)
    }
  }

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
    document.title = t(details.siteTitle)
  }, [lang, t])

  useEffect(() => {
    const theme = details.theme || {}
    Object.entries(theme).forEach(([k, v]) => {
      if (k.startsWith('_') || k === 'style') return
      if (typeof v === 'string' && v.startsWith('#')) {
        document.documentElement.style.setProperty(`--${k === 'canvas' ? 'canvas' : k}`, v)
      } else if (['primary', 'secondary', 'background', 'foreground'].includes(k)) {
        document.documentElement.style.setProperty(`--${k}`, v)
      }
    })
    if (theme.canvas) document.documentElement.style.setProperty('--canvas', theme.canvas)
    if (theme.ink) document.documentElement.style.setProperty('--ink', theme.ink)
    if (theme.maroon) document.documentElement.style.setProperty('--maroon', theme.maroon)
    if (theme.terracotta) document.documentElement.style.setProperty('--terracotta', theme.terracotta)
    if (theme.gold) document.documentElement.style.setProperty('--gold', theme.gold)
    if (theme.inkSoft) document.documentElement.style.setProperty('--ink-soft', theme.inkSoft)
  }, [])

  useEffect(() => {
    // Lock page scroll only while the door is up; clear both axes so sticky works
    if (introGone) {
      document.body.style.removeProperty('overflow')
    } else {
      document.body.style.overflow = 'hidden'
    }
    if (inviteReady) window.scrollTo(0, 0)
  }, [introGone, inviteReady])

  return (
    <LangContext.Provider value={{ lang, t }}>
      <audio ref={audioRef} src={musicTrack} loop preload="none" aria-hidden="true" />

      {!introGone && (
        <IntroDoor
          onReveal={() => setInviteReady(true)}
          onContentEnter={() => setContentEnter(true)}
          onOpen={() => setIntroGone(true)}
          onStartMusic={startMusic}
        />
      )}

      <div className="rp-shell">
        <div className={cn('rp-stage', inviteReady ? 'is-live' : 'is-waiting')}>
          {inviteReady && (
            <main
              className={cn(
                'rajasthan-palace',
                contentEnter && !introGone && 'is-entering',
                introGone && 'is-entered',
              )}
            >
              <AppLayout>
                <Hero details={details} enter={contentEnter} />
                <Families details={details} />
                <Events details={details} />
                <Moments details={details} />
                <Rsvp details={details} />
                <Footer details={details} />
              </AppLayout>
            </main>
          )}
        </div>
      </div>

      {introGone && (
        <div className="rp-float">
          <button type="button" onClick={toggleMusic} aria-pressed={musicPlaying} aria-label={musicPlaying ? t({ en: 'Pause music', hi: 'संगीत रोकें' }) : t({ en: 'Play music', hi: 'संगीत चलाएँ' })}>
            {musicPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
          {[['en', 'EN'], ['hi', 'हिं']].map(([k, label]) => (
            <button key={k} type="button" className={lang === k ? 'is-on' : ''} onClick={() => setLang(k)}>{label}</button>
          ))}
        </div>
      )}
    </LangContext.Provider>
  )
}

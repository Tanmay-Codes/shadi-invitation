import { useEffect, useMemo, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import details from '@details'
import { LangContext, makeT } from '@/lib/i18n'
import { themeArt } from '@/lib/assets'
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
  const [introVideoReady, setIntroVideoReady] = useState(false)
  const [introProgress, setIntroProgress] = useState({ loaded: 0, total: 0 })
  const [introFailed, setIntroFailed] = useState(false)
  const [heroAssetsReady, setHeroAssetsReady] = useState(false)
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
    if (!introVideoReady) return undefined

    let active = true
    const loadImage = (src, priority = 'low') => new Promise((resolve) => {
      const image = new Image()
      image.decoding = 'async'
      image.fetchPriority = priority
      image.onload = async () => {
        try { await image.decode() } catch {}
        resolve()
      }
      image.onerror = resolve
      image.src = src
      if (image.complete) resolve()
    })

    Promise.all([
      loadImage(themeArt.heroSky, 'high'),
      loadImage(themeArt.heroFront, 'high'),
      loadImage(themeArt.ganesh, 'high'),
    ]).then(() => {
      if (active) setHeroAssetsReady(true)
    })

    return () => { active = false }
  }, [introVideoReady])

  useEffect(() => {
    if (!heroAssetsReady) return undefined
    const warmThemeImages = () => {
      Object.values(themeArt)
        .filter((src) => typeof src === 'string' && /\.(?:webp|png|jpe?g)(?:$|\?)/i.test(src))
        .filter((src) => ![themeArt.heroSky, themeArt.heroFront, themeArt.ganesh].includes(src))
        .forEach((src) => {
          const image = new Image()
          image.decoding = 'async'
          image.fetchPriority = 'low'
          image.src = src
        })
    }
    const hasRequestIdle = typeof window.requestIdleCallback === 'function'
    const id = hasRequestIdle
      ? window.requestIdleCallback(warmThemeImages, { timeout: 1800 })
      : window.setTimeout(warmThemeImages, 900)
    return () => {
      if (hasRequestIdle && window.cancelIdleCallback) window.cancelIdleCallback(id)
      else window.clearTimeout(id)
    }
  }, [heroAssetsReady])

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
          onVideoReady={setIntroVideoReady}
          onVideoProgress={setIntroProgress}
          onVideoError={setIntroFailed}
          canOpen={introVideoReady && heroAssetsReady}
          onReveal={() => setInviteReady(true)}
          onContentEnter={() => setContentEnter(true)}
          onOpen={() => setIntroGone(true)}
          onStartMusic={startMusic}
        />
      )}

      {!(introVideoReady && heroAssetsReady) && !introGone && (
        <div className="rp-boot" role="status" aria-live="polite">
          <img src={themeArt.ganesh} alt="" aria-hidden="true" />
          <span className="rp-boot__spinner" aria-hidden="true" />
          <p>{introFailed
            ? t({ en: 'The intro video could not load. Check your connection and retry.', hi: 'वीडियो लोड नहीं हुआ। इंटरनेट जाँचकर फिर कोशिश करें।' })
            : !introVideoReady && introProgress.total > 0
              ? t({
                  en: `Downloading the intro video… ${Math.min(100, Math.round((introProgress.loaded / introProgress.total) * 100))}%`,
                  hi: `परिचय वीडियो डाउनलोड हो रहा है… ${Math.min(100, Math.round((introProgress.loaded / introProgress.total) * 100))}%`,
                })
              : !introVideoReady && introProgress.loaded > 0
                ? t({
                    en: `Downloading the intro video… ${Math.ceil(introProgress.loaded / 1024)} KB`,
                    hi: `परिचय वीडियो डाउनलोड हो रहा है… ${Math.ceil(introProgress.loaded / 1024)} KB`,
                  })
                : !introVideoReady
                  ? t({ en: 'Downloading the intro video…', hi: 'परिचय वीडियो डाउनलोड हो रहा है…' })
                  : t({ en: 'Preparing the first screen…', hi: 'पहली स्क्रीन तैयार हो रही है…' })}</p>
          {!introFailed && !introVideoReady && introProgress.total > 0 && (
            <div
              className="rp-boot__progress"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.min(100, Math.round((introProgress.loaded / introProgress.total) * 100))}
            >
              <span style={{ width: `${Math.min(100, (introProgress.loaded / introProgress.total) * 100)}%` }} />
            </div>
          )}
          {introFailed && (
            <button type="button" className="rp-boot__retry" onClick={() => window.location.reload()}>
              {t({ en: 'Retry', hi: 'फिर कोशिश करें' })}
            </button>
          )}
        </div>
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

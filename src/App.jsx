import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Volume2, VolumeX } from 'lucide-react'
import details from '@details'
import { LangContext, makeT } from '@/lib/i18n'
import musicTrack from '@/assets/music/music-1.mp3'
import Petals from '@/components/Petals'
import Envelope from '@/components/Envelope'
import Hero from '@/components/Hero'
import Invitation from '@/components/Invitation'
import Events from '@/components/Events'
import Rsvp from '@/components/Rsvp'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/button'
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true }) // stops phone address-bar show/hide from re-triggering layout

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'hi')
  const [opened, setOpened] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [musicError, setMusicError] = useState('')
  const audioRef = useRef(null)
  const t = useMemo(() => makeT(lang), [lang])

  const startMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.35
    audio.play().then(() => {
      setMusicPlaying(true)
      setMusicError('')
    }).catch((error) => {
      setMusicPlaying(false)
      if (error.name === 'NotAllowedError' || error.name === 'AbortError') return
      console.error('Background music could not be played.', error)
      setMusicError(t({ en: 'Background music could not be played.', hi: 'पृष्ठभूमि संगीत नहीं चल सका।' }))
    })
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

  useEffect(() => { // theme overrides from details.json
    Object.entries(details.theme || {}).forEach(([k, v]) => { if (!k.startsWith('_')) document.documentElement.style.setProperty(`--${k}`, v) })
  }, [])

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    if (!opened) return
    window.scrollTo(0, 0)
    // sections mount only after the envelope opens, so measure once everything (fonts included) is ready
    const refresh = () => ScrollTrigger.refresh()
    const id = requestAnimationFrame(refresh)
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => { cancelAnimationFrame(id); window.removeEventListener('load', refresh) }
  }, [opened])

  return (
    <LangContext.Provider value={{ lang, t }}>
      <audio ref={audioRef} src={musicTrack} loop preload="none" aria-hidden="true" />
      <Petals />
      {!opened && <Envelope details={details} onOpen={() => setOpened(true)} onStartMusic={startMusic} />}
      {opened && (
        <>
          <main className="relative z-10">
            <Hero details={details} />
            <Invitation details={details} />
            <Events details={details} />
            <Rsvp details={details} />
            <Footer details={details} />
          </main>
          <div className="fixed right-3 top-3 z-[45] flex items-center gap-2">
            <button
              onClick={toggleMusic}
              aria-label={t(musicPlaying
                ? { en: 'Pause background music', hi: 'पृष्ठभूमि संगीत रोकें' }
                : { en: 'Play background music', hi: 'पृष्ठभूमि संगीत चलाएँ' })}
              aria-pressed={musicPlaying}
              title={musicError || undefined}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 bg-background/50 text-foreground backdrop-blur-md"
            >
              {musicPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <div className="flex overflow-hidden rounded-full border border-gold/25 bg-background/50 text-sm backdrop-blur-md">
              {[['en', 'EN'], ['hi', 'हिं']].map(([k, l]) => (
                <button key={k} onClick={() => setLang(k)} className={`min-h-10 px-3.5 py-2 font-semibold transition-colors ${lang === k ? 'bg-primary text-primary-foreground' : ''}`}>{l}</button>
              ))}
            </div>
          </div>
          {musicError && <p className="sr-only" role="status">{musicError}</p>}
          {/* <div className="fixed bottom-4 left-0 right-0 z-[45] flex justify-center">
            <Button size="lg" onClick={() => document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' })} className="shadow-md shadow-black/25">
              {t({ en: 'RSVP', hi: 'उपस्थिति बताएँ' })}
            </Button>
          </div> */}
        </>
      )}
    </LangContext.Provider>
  )
}

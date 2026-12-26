import { useEffect, useRef, useState } from 'react'
import { Lock } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { themeArt } from '@/lib/assets'

/**
 * Door opens over the invite. Content is mounted underneath as soon as the
 * video starts, then fades/zooms in when the door zoom begins — no black gap.
 */
export default function IntroDoor({ onReveal, onContentEnter, onOpen, onStartMusic, onVideoReady, onVideoProgress, onVideoError, canOpen = false }) {
  const { t } = useLang()
  const videoRef = useRef(null)
  const revealed = useRef(false)
  const entered = useRef(false)
  const fading = useRef(false)
  const [busy, setBusy] = useState(false)
  const [videoStarted, setVideoStarted] = useState(false)
  const [videoSrc, setVideoSrc] = useState('')
  const [videoError, setVideoError] = useState(false)
  const [phase, setPhase] = useState('closed') // closed | playing | fading

  useEffect(() => {
    const controller = new AbortController()
    let objectUrl
    let lastProgressAt = Date.now()
    let stalled = false
    const stallWatch = window.setInterval(() => {
      if (!controller.signal.aborted && Date.now() - lastProgressAt > 45000) {
        stalled = true
        controller.abort()
      }
    }, 5000)

    fetch(themeArt.introVideo, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Intro video request failed: ${response.status}`)
        const total = Number(response.headers.get('content-length')) || 0
        if (!response.body?.getReader) {
          const blob = await response.blob()
          onVideoProgress?.({ loaded: blob.size, total: blob.size })
          return blob
        }
        const reader = response.body.getReader()
        const chunks = []
        let loaded = 0
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          chunks.push(value)
          loaded += value.byteLength
          lastProgressAt = Date.now()
          onVideoProgress?.({ loaded, total })
        }
        return new Blob(chunks, { type: response.headers.get('content-type') || 'video/mp4' })
      })
      .then((videoBlob) => {
        if (controller.signal.aborted) return
        objectUrl = URL.createObjectURL(videoBlob)
        setVideoSrc(objectUrl)
        // The full MP4 is now local. Do not wait for loadeddata here: some
        // mobile browsers defer that event until playback is requested.
        onVideoReady?.(true)
      })
      .catch((error) => {
        if (error.name !== 'AbortError' || stalled) {
          setVideoError(true)
          onVideoError?.(true)
        }
      })
      .finally(() => window.clearInterval(stallWatch))

    return () => {
      controller.abort()
      window.clearInterval(stallWatch)
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [onVideoError, onVideoProgress, onVideoReady])

  const finish = () => {
    if (fading.current) return
    fading.current = true
    if (!entered.current) {
      entered.current = true
      onContentEnter?.()
    }
    setPhase('fading')
    // Content already under the door — lift overlay without a black gap
    window.setTimeout(() => onOpen?.(), 550)
  }

  const open = async () => {
    if (busy || !canOpen) return
    setBusy(true)
    onStartMusic?.()
    // Mount invite under the door immediately so fade never hits black
    if (!revealed.current) {
      revealed.current = true
      onReveal?.()
    }
    setPhase('playing')
    const video = videoRef.current
    if (!video) {
      onContentEnter?.()
      finish()
      return
    }
    try {
      video.currentTime = 0
      await video.play()
      setVideoStarted(true)
    } catch {
      onContentEnter?.()
      finish()
    }
  }

  const onTimeUpdate = () => {
    const video = videoRef.current
    if (!video || !video.duration) return
    // Door zoom typically begins mid-clip — sync content fade/zoom here
    if (!entered.current && video.currentTime / video.duration >= 0.38) {
      entered.current = true
      onContentEnter?.()
    }
  }

  return (
    <div
      className={`rp-intro ${phase === 'playing' ? 'is-playing' : ''} ${videoStarted ? 'is-video-playing' : ''} ${phase === 'fading' ? 'is-fading is-playing' : ''} is-ready`}
      aria-live="polite"
    >
      <div className="rp-intro__frame">
        <img
          className="rp-intro__poster"
          src={themeArt.introPoster}
          alt=""
          draggable={false}
          decoding="async"
        />
        <video
          ref={videoRef}
          className="rp-intro__video"
          src={videoSrc || undefined}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onTimeUpdate={onTimeUpdate}
          onPlaying={() => setVideoStarted(true)}
          onEnded={finish}
        />
        {phase === 'playing' && !videoStarted && (
          <div className="rp-intro__buffer" role="status" aria-live="polite">
            <span aria-hidden="true" />
            {t({ en: 'Starting the reveal…', hi: 'द्वार खुल रहा है…' })}
          </div>
        )}
        <div className="rp-intro__latch">
          <button type="button" className="rp-intro__pill" onClick={open} disabled={busy || !canOpen} aria-busy={busy || !canOpen}>
            <Lock size={16} aria-hidden="true" />
            {videoError
              ? t({ en: 'Intro video unavailable', hi: 'वीडियो उपलब्ध नहीं है' })
              : canOpen
                ? t({ en: 'Tap to open', hi: 'खोलने के लिए छुएँ' })
                : t({ en: 'Preparing invitation…', hi: 'निमंत्रण तैयार हो रहा है…' })}
          </button>
        </div>
      </div>
    </div>
  )
}

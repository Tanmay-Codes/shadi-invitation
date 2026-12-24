import { useRef } from 'react'
import gsap from 'gsap'
import { useLang } from '@/lib/i18n'
import { burst } from './Petals'

// 3D envelope: tap the wax seal -> flap flips open in 3D, letter rises, whole scene zooms through.
export default function Envelope({ details, onOpen, onStartMusic }) {
  const { t } = useLang()
  const root = useRef(null), flap = useRef(null), letter = useRef(null), env = useRef(null), seal = useRef(null), busy = useRef(false)

  const open = (e) => {
    if (busy.current) return
    busy.current = true
    onStartMusic?.()
    const r = seal.current.getBoundingClientRect()
    burst(r.left + r.width / 2, r.top + r.height / 2, 36)
    gsap.timeline({ onComplete: onOpen })
      .to(seal.current, { scale: 1.28, opacity: 0, duration: 0.4, ease: 'power2.out' })
      .to(flap.current, { rotationX: -180, duration: 1.05, ease: 'power2.inOut' }, '<0.12')
      .set(flap.current, { zIndex: 0 }, '<0.5')
      .to(letter.current, { y: -150, duration: 0.95, ease: 'power2.out' }, '-=0.25')
      .to(env.current, { scale: 2.2, z: 160, opacity: 0, duration: 1.1, ease: 'power2.in' }, '+=0.18')
      .to(root.current, { opacity: 0, duration: 0.55 }, '-=0.45')
  }

  return (
    <div ref={root} className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_30%,#4a0f33,#1a0512_70%)] px-6" style={{ perspective: 1100 }}>
      <p className="mb-8 text-center font-display text-lg text-gold">{t(details.blessing.line1)}</p>
      <div ref={env} className="preserve-3d relative h-[210px] w-[310px] max-w-full rounded-lg ring-1 ring-gold/80" style={{ transform: 'rotateX(12deg)' }}>
        <div className="absolute inset-0 rounded-lg border border-gold/70 bg-[#7a1237] shadow-2xl shadow-black/60" />
        <div ref={letter} className="absolute left-3 right-3 top-3 z-[1] flex h-[190px] flex-col items-center justify-center rounded-md bg-[#fff6dc] text-center text-[#5b0f2b]">
          <span className="font-display text-2xl">{t(details.couple.groom)}</span>
          <span className="text-sm">{t(details.couple.weds)}</span>
          <span className="font-display text-2xl">{t(details.couple.bride)}</span>
        </div>
        <div className="absolute inset-0 z-[2] rounded-lg" style={{ background: 'linear-gradient(135deg,#a3194a 0 50%,transparent 50%) , linear-gradient(225deg,#8f1442 0 50%,transparent 50%), #9b1647', clipPath: 'polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)' }} />
        <div ref={flap} className="absolute left-0 top-0 z-[3] h-[110px] w-full" style={{ transformOrigin: 'top', clipPath: 'polygon(0 0,100% 0,50% 100%)', background: 'linear-gradient(#c2255c,#9b1647)', backfaceVisibility: 'visible' }} />
        <button ref={seal} onClick={open} aria-label="Open invitation" className="absolute inset-x-0 mx-auto top-[84px] z-[4] flex h-16 w-16 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fde68a,#f59e0b_60%,#b45309)] font-display text-2xl text-[#5b0f2b] shadow-lg ring-2 ring-amber-200/40">ॐ</button>
      </div>
      <p className="mt-10 text-center text-sm text-muted-foreground">{t({ en: 'Tap the seal to open ✨', hi: 'खोलने के लिए मुहर को छुएँ ✨' })}</p>
    </div>
  )
}

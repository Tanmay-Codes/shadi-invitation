import introPoster from '@/assets/theme/royal-rajasthan/intro-poster.webp'
import introVideo from '@/assets/theme/royal-rajasthan/intro-1-fast.mp4'
import heroSky from '@/assets/theme/royal-rajasthan/hero-sky.webp'
import heroFront from '@/assets/theme/royal-rajasthan/hero-front-2.webp'
import familiesBg from '@/assets/theme/royal-rajasthan/families-bg.webp'
import eventsSky from '@/assets/theme/royal-rajasthan/events-sky.webp'
import eventsTop from '@/assets/theme/royal-rajasthan/events-top.webp'
import eventsBottom from '@/assets/theme/royal-rajasthan/events-bottom.webp'
import eventCard from '@/assets/theme/royal-rajasthan/event-card.webp'
import galleryBg from '@/assets/theme/royal-rajasthan/gallery-bg-2.webp'
import rsvpSky from '@/assets/theme/royal-rajasthan/rsvp-sky.webp'
import rsvpFront from '@/assets/theme/royal-rajasthan/rsvp-front.webp'
import rsvpScrollTop from '@/assets/theme/royal-rajasthan/rsvp-scroll-top.webp'
import rsvpScrollBottom from '@/assets/theme/royal-rajasthan/rsvp-scroll-bottom.webp'
import rsvpPaper from '@/assets/theme/royal-rajasthan/rsvp-paper-2.webp'
import footerSky from '@/assets/theme/royal-rajasthan/footer-sky.webp'
import footerFront from '@/assets/theme/royal-rajasthan/footer-front.webp'
import footerLantern from '@/assets/theme/royal-rajasthan/footer-lantern.webp'
import sidePicker from '@/assets/theme/royal-rajasthan/side-picker-2.webp'
import sideGroom from '@/assets/theme/rajasthan-palace/side-groom.webp'
import sideBride from '@/assets/theme/rajasthan-palace/side-bride.webp'
import ganesh from '@/assets/theme/ganesh.webp'
import artHaldi from '@/assets/illustrations/haldi.webp'
import artMehndi from '@/assets/illustrations/mehndi.webp'
import artSangeet from '@/assets/illustrations/sangeet.webp'
import artWedding from '@/assets/illustrations/wedding.webp'
import artReception from '@/assets/illustrations/reception.webp'

const momentFiles = import.meta.glob('@/assets/moments/*.{webp,jpg,jpeg,png,svg}', { eager: true, import: 'default' })

export const themeArt = {
  introPoster,
  introVideo,
  heroSky,
  heroFront,
  familiesBg,
  eventsSky,
  eventsTop,
  eventsBottom,
  eventCard,
  galleryBg,
  rsvpSky,
  rsvpFront,
  rsvpScrollTop,
  rsvpScrollBottom,
  rsvpPaper,
  footerSky,
  footerFront,
  footerLantern,
  sidePicker,
  sideGroom,
  sideBride,
  ganesh,
}

export const illustrations = {
  haldi: artHaldi,
  mehndi: artMehndi,
  sangeet: artSangeet,
  wedding: artWedding,
  reception: artReception,
}

/** Resolve photo-1 → webp/jpg/png/svg from src/assets/moments */
export function resolveMomentSrc(id) {
  const exts = ['webp', 'jpg', 'jpeg', 'png', 'svg']
  for (const ext of exts) {
    const key = Object.keys(momentFiles).find((k) => k.endsWith(`/${id}.${ext}`))
    if (key) return momentFiles[key]
  }
  return null
}

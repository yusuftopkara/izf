'use client'

import Image from 'next/image'
import StageSpot from './StageSpot'
import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../context/LocaleContext'
import { TicketButton } from './TicketClient'

const VIDEO = '/videos/izf-festival.mp4'
const POSTER = '/images/izf-festival-poster.jpg'

export default function StageHero() {
  const { t } = useLocale()
  const [isDesktop, setIsDesktop] = useState(false)
  const [muted, setMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  // Paralaks: hero kaydırıldıkça arka plan yakınlaşır, içerik yavaşça yükselip söner
  useEffect(() => {
    // Paralaks yalnızca masaüstünde: telefonda her kaydırma karesinde tüm hero'yu
    // yeniden hesaplatmak ekran kararmasına yol açıyordu.
    const parallax =
      window.matchMedia('(min-width: 768px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let off = false
    const update = () => {
      raf = 0
      const el = sectionRef.current
      if (!el) return
      const p = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight))
      if (parallax) el.style.setProperty('--hp', p.toFixed(4))
      // hero ekrandan çıkınca spot, logo ve arka plan animasyonlarını durdur
      const nowOff = p >= 0.98
      if (nowOff !== off) {
        off = nowOff
        el.toggleAttribute('data-off', off)
      }
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const check = () => setIsDesktop(mq.matches && !reduce.matches)
    check()
    mq.addEventListener('change', check)
    return () => mq.removeEventListener('change', check)
  }, [])

  function toggleMute() {
    const v = videoRef.current
    if (!v) return
    v.muted = !muted
    setMuted(!muted)
  }

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink"
      aria-labelledby="hero-title"
      style={{ ['--hp' as string]: 0 }}
    >
      {/* Sahne: video (masaüstü) / poster (mobil), yavaş yakınlaşma */}
      <div className="absolute inset-0 -z-20 overflow-hidden" style={{ transform: 'scale(calc(1 + var(--hp) * 0.25))', transformOrigin: '50% 30%' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={POSTER} alt="" aria-hidden="true" fetchPriority="high" className="ken-burns absolute inset-0 h-full w-full object-cover" />
        {isDesktop && (
          <video
            ref={videoRef}
            src={VIDEO}
            poster={POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="ken-burns absolute inset-0 h-full w-full object-cover"
          />
        )}
        {/* kırmızı sahne ışığı ve okunabilirlik katmanı */}
        <div className="absolute inset-0 bg-[#7a1022]/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(7,5,6,0.1),rgba(7,5,6,0.45)_50%,rgba(7,5,6,0.92)_90%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {/* sahne spotları (lamba + hüzme) */}
      <StageSpot side="left" />
      <StageSpot side="right" />

      {/* Perdeler */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        <div className="curtain-left velvet absolute inset-y-0 left-0 w-1/2 shadow-[24px_0_60px_rgba(60,0,10,0.55)]" />
        <div className="curtain-right velvet absolute inset-y-0 right-0 w-1/2 shadow-[-24px_0_60px_rgba(60,0,10,0.55)]" />
        <div className="velvet-valance absolute inset-x-0 top-0 h-[92px] sm:h-[104px]" />
      </div>

      {/* İçerik (paralaks sarmalayıcı) */}
      <div className="relative z-10" style={{ transform: 'translateY(calc(var(--hp) * 180px)) scale(calc(1 - var(--hp) * 0.12))', opacity: 'calc(1 - var(--hp) * 1.4)' }}>
      <div className="stage-reveal flex flex-col items-center px-6 pb-16 pt-28 text-center sm:pt-32">
        <div className="logo-float relative h-[250px] w-[250px] sm:h-[330px] sm:w-[330px]">
          <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,224,138,0.45),rgba(179,18,46,0.22)_45%,transparent_72%)]" />
          <Image
            src="/images/izf-10-logo.png"
            alt="10th International Istanbul Zumba Festival"
            fill
            priority
            quality={95}
            sizes="(min-width: 640px) 330px, 250px"
            className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
          />
        </div>

        <p className="mt-4 font-script text-4xl leading-none text-gold-light drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:text-5xl">{t('hero.kicker')}</p>
        <h1 id="hero-title" className="mt-2 max-w-4xl font-display text-[2.6rem] font-bold leading-[1.02] text-ivory sm:text-6xl lg:text-7xl">
          {t('hero.title')}
        </h1>

        <p className="mt-6 text-xl font-medium text-gold-light sm:text-2xl">{t('hero.date')}</p>
        <p className="mt-1 text-base text-ivory/75 sm:text-lg">{t('hero.location')}</p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <TicketButton label={t('hero.cta')} />
          <a
            href="#program"
            className="rounded-full px-6 py-3 text-base font-medium text-ivory/85 underline decoration-gold/60 underline-offset-8 transition hover:text-gold-light"
          >
            {t('hero.programLink')}
          </a>
        </div>
      </div>
      </div>

      {isDesktop && (
        <button
          onClick={toggleMute}
          aria-label={muted ? t('hero.unmute') : t('hero.mute')}
          className="absolute bottom-6 right-6 z-30 grid h-11 w-11 place-items-center rounded-full bg-black/50 text-ivory backdrop-blur transition hover:bg-black/70"
        >
          {muted ? (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" /></svg>
          )}
        </button>
      )}
    </section>
  )
}

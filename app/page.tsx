'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import StageHero from './components/StageHero'
import Countdown from './components/Countdown'
import Lightbox from './components/Lightbox'
import Reveal, { SpotlightCard, ScrollProgress } from './components/Reveal'
import PresenterModal from './components/PresenterModal'
import { TicketButton, WhatsAppIcon } from './components/TicketClient'
import { useLocale } from './context/LocaleContext'
import { api, type SiteContent } from './lib/api'
import {
  HIGHLIGHTS,
  HOST,
  INSTAGRAM_URL,
  LINEUP_POSTER,
  PRESENTERS,
  PROGRAM,
  SURPRISE_COUNT,
  whatsappLink,
  type Localized,
  type Presenter,
} from './lib/festival'

// Mekân bilgisi yönetim panelinden gelebilir; gelmezse bu kullanılır.
const DEFAULT_VENUE: NonNullable<SiteContent['venue']> = {
  name: 'Green Park Hotel Pendik',
  address: 'Kaynarca, Erol Kaya Cd No:204, 34890 Pendik / İstanbul',
  description: 'Convention Center',
  map_embed_url:
    'https://www.google.com/maps?q=Green+Park+Hotel+Pendik+Convention+Center&output=embed',
}

function useL() {
  const { locale } = useLocale()
  return (v: Localized) => v[locale]
}

function SectionHeading({ title, lead, align = 'center' }: { title: string; lead?: string; align?: 'center' | 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto mb-12 max-w-2xl text-center' : 'mb-10 max-w-2xl'}>
      <h2 className="gold-foil font-display text-4xl font-bold leading-tight sm:text-5xl">{title}</h2>
      {align === 'center' && <span className="gold-rule" aria-hidden="true" />}
      {lead && <p className="mt-4 text-lg leading-relaxed text-ivory/85">{lead}</p>}
    </div>
  )
}

// ─── Sayaç ────────────────────────────────────────────────────────────────────
function CountdownSection() {
  const { t } = useLocale()
  return (
    <section className="relative bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(184,20,47,0.18),#070506_70%)] px-4 pb-20 pt-6" aria-labelledby="countdown-title">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-8 text-center">
          <h2 id="countdown-title" className="font-script text-4xl text-gold-light sm:text-5xl">
            {t('countdown.title')}
          </h2>
          <p className="mt-2 text-ivory/80">{t('countdown.date')}</p>
        </Reveal>
        <Reveal delay={120}>
          <Countdown />
        </Reveal>
        <Reveal delay={220} className="mt-12 flex flex-col items-center text-center">
          <a
            href={whatsappLink(t('whatsapp.festivalMessage'))}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-pulse group inline-flex items-center justify-center gap-4 rounded-full bg-gradient-to-b from-[#f8e2a6] via-[#e8bd55] to-[#b8841f] px-12 py-5 text-xl font-semibold text-[#2a0a12] transition duration-300 hover:scale-[1.05] hover:brightness-110 active:scale-95 sm:px-16 sm:py-6 sm:text-2xl"
          >
            <WhatsAppIcon className="h-7 w-7 transition-transform duration-300 group-hover:rotate-[-12deg]" />
            {t('countdown.cta')}
          </a>
          <p className="mt-5 text-ivory/80">{t('countdown.ctaNote')}</p>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Program (4 gün) ─────────────────────────────────────────────────────────
function Program() {
  const { t } = useLocale()
  const L = useL()
  return (
    <section id="program" className="scroll-mt-20 bg-[radial-gradient(ellipse_55%_45%_at_50%_0%,rgba(184,20,47,0.22),#070506_75%)] px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading title={t('program.title')} lead={t('program.lead')} />
        </Reveal>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAM.map((d, i) => (
            <Reveal as="li" key={d.date.tr} delay={i * 130} from={i % 2 === 0 ? 'left' : 'right'}>
              <SpotlightCard className="h-full rounded-3xl">
                <div className="ticket-stub flex h-full flex-col rounded-3xl bg-gradient-to-br from-[#b8142f] via-[#7a1022] to-[#3a0c16] p-7 ring-1 ring-gold/40 shadow-[0_24px_60px_-28px_rgba(184,20,47,0.7)] shadow-[0_24px_60px_-30px_rgba(184,20,47,0.6)]">
                  <p className="text-base font-medium text-gold-light">{L(d.day)}</p>
                  <p className="gold-foil mt-1 font-display text-5xl font-bold leading-none">{L(d.date)}</p>
                  <div className="my-6 border-t border-dashed border-gold/40" />
                  <h3 className="font-display text-2xl font-semibold leading-snug text-ivory">{L(d.title)}</h3>
                  <p className="mt-3 text-[1.05rem] leading-relaxed text-ivory/90">{L(d.detail)}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

// ─── Eğitmen kadrosu ─────────────────────────────────────────────────────────
function Lineup() {
  const { t } = useLocale()
  const L = useL()
  const featured = PRESENTERS.filter((p) => p.featured && p.poster)
  const rest = PRESENTERS.filter((p) => !p.featured)
  const gallery = [
    ...featured.map((p) => ({ src: p.poster!, alt: `${p.name} – ${t('lineup.specialGuest')}` })),
    { src: LINEUP_POSTER, alt: t('lineup.fullPosterAlt') },
  ]
  const [open, setOpen] = useState<number | null>(null)
  const [card, setCard] = useState<{ p: Presenter; role: string } | null>(null)

  return (
    <section id="lineup" className="relative scroll-mt-20 overflow-hidden bg-ink px-4 py-24">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(184,20,47,0.16),transparent_65%)]" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading title={t('lineup.title')} lead={t('lineup.lead')} />
        </Reveal>

        {/* Özel konuklar: festivalin resmi posterleri */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.name} delay={i * 140} from="zoom">
              <SpotlightCard className="rounded-[2rem]">
                <button
                  onClick={() => setCard({ p, role: t('lineup.specialGuest') })}
                  aria-label={`${t('presenterCard.open')}: ${p.name}`}
                  className="block w-full overflow-hidden rounded-[2rem] text-left ring-1 ring-gold/40 transition-shadow duration-500 hover:ring-gold hover:shadow-[0_30px_80px_-20px_rgba(233,185,73,0.45)]"
                >
                  <div className="relative aspect-[9/16] overflow-hidden">
                    <Image
                      src={p.poster!}
                      alt={`${p.name} – ${t('lineup.specialGuest')}`}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.08]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                  <div className="flex items-baseline justify-between gap-3 bg-velvet-deep px-6 py-4">
                    <span className="font-display text-xl font-semibold text-ivory">{p.name}</span>
                    <span className="shrink-0 text-sm text-ivory/75">{p.country && L(p.country)}</span>
                  </div>
                </button>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Tüm kadro posteri + isim listesi */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-start">
          <Reveal>
            <SpotlightCard className="rounded-[2rem] lg:sticky lg:top-24">
              <button
                onClick={() => setOpen(gallery.length - 1)}
                aria-label={`${t('gallery.zoom')}: ${t('lineup.fullPosterAlt')}`}
                className="block w-full overflow-hidden rounded-[2rem] ring-1 ring-gold/40 transition-shadow duration-500 hover:ring-gold"
              >
                <div className="relative aspect-[9/16] overflow-hidden">
                  <Image
                    src={LINEUP_POSTER}
                    alt={t('lineup.fullPosterAlt')}
                    fill
                    sizes="(min-width: 1024px) 360px, 100vw"
                    className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.06]"
                  />
                </div>
              </button>
            </SpotlightCard>
          </Reveal>

          <div>
            <Reveal>
              <button
                onClick={() => setCard({ p: HOST, role: t('presenterCard.host') })}
                aria-label={`${t('presenterCard.open')}: ${HOST.name}`}
                className="group flex w-full flex-col items-start justify-between gap-2 rounded-3xl border border-gold/40 bg-gradient-to-r from-[#2a0a12] to-[#120b0d] px-7 py-6 text-left transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_20px_50px_-20px_rgba(246,197,68,0.5)] sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-script text-2xl leading-none text-gold-light">{HOST.note && L(HOST.note)}</p>
                  <p className="font-display text-2xl font-semibold text-ivory transition group-hover:text-gold-light">{HOST.name}</p>
                </div>
                <p className="text-ivory/75">{HOST.country && L(HOST.country)}</p>
              </button>
            </Reveal>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {rest.map((p, i) => (
                <Reveal as="li" key={p.name} delay={(i % 2) * 80}>
                  <button
                    onClick={() => setCard({ p, role: t('presenterCard.presenter') })}
                    aria-label={`${t('presenterCard.open')}: ${p.name}`}
                    className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-gold/[0.08] hover:shadow-[0_14px_40px_-18px_rgba(246,197,68,0.55)]"
                  >
                    <span className="font-display text-xl font-semibold text-ivory transition group-hover:text-gold-light">{p.name}</span>
                    <span className="flex shrink-0 items-center gap-2 text-sm text-ivory/75">
                      {p.country && L(p.country)}
                      <svg viewBox="0 0 24 24" className="h-4 w-4 -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                  </button>
                </Reveal>
              ))}
              {Array.from({ length: SURPRISE_COUNT }).map((_, i) => (
                <Reveal as="li" key={`s${i}`} delay={i * 80}>
                  <div className="flex items-baseline justify-between gap-4 rounded-2xl border border-dashed border-gold/50 px-5 py-4">
                    <span className="gold-foil font-display text-xl font-bold italic">{t('lineup.surprise')}</span>
                    <span className="text-sm text-ivory/70">{t('lineup.surpriseNote')}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {open !== null && <Lightbox images={gallery} initialIndex={open} onClose={() => setOpen(null)} />}
      {card && <PresenterModal presenter={card.p} role={card.role} onClose={() => setCard(null)} />}
    </section>
  )
}

// ─── Kayan isim şeridi ──────────────────────────────────────────────────────
// CSS animasyonu şeridi yarım piksellik konumlardan geçirdiği için tarayıcı
// bayrakları (ve yazıyı) bulanıklaştırıyordu. Burada konum her karede ekranın
// gerçek piksel ızgarasına yuvarlanır → bayraklar kayarken de keskin kalır.
const MARQUEE_SECONDS = 38 // bir tam turun süresi (eski CSS animasyonuyla aynı hız)

function useCrispMarquee() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.style.animation = 'none' // JS devreye girince CSS yedek animasyonu kapat

    let half = el.scrollWidth / 2
    const ro = new ResizeObserver(() => { half = el.scrollWidth / 2 })
    ro.observe(el)

    let x = 0
    let last = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100) // sekme arka plandan dönünce sıçramasın
      last = now
      if (half > 0) {
        x -= (half / MARQUEE_SECONDS) * (dt / 1000)
        if (x <= -half) x += half
        const dpr = window.devicePixelRatio || 1
        el.style.transform = `translate3d(${Math.round(x * dpr) / dpr}px,0,0)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])
  return ref
}

function NameMarquee() {
  const people = [HOST, ...PRESENTERS]
  const trackRef = useCrispMarquee()
  const row = (
    <div className="flex shrink-0 items-center">
      {people.map(({ name: n, flags }) => (
        <span key={n} className="flex items-center whitespace-nowrap px-6 font-display text-3xl italic text-gold-light/90 sm:text-4xl">
          {flags && flags.length > 0 && (
            <span className="mr-4 flex shrink-0 -space-x-2.5">
              {flags.map((c) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={c}
                  src={`/flags/${c}.svg`}
                  alt=""
                  width={40}
                  height={40}
                  decoding="async"
                  className="h-9 w-9 rounded-full object-cover ring-2 ring-gold/80 shadow-[0_0_10px_rgba(232,189,85,0.35)] sm:h-10 sm:w-10"
                />
              ))}
            </span>
          )}
          {n}
          <svg viewBox="0 0 24 24" className="ml-12 h-5 w-5 fill-gold" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" /></svg>
        </span>
      ))}
    </div>
  )
  return (
    <div className="relative overflow-hidden border-y border-gold/40 bg-gradient-to-r from-[#3a0c16] via-[#b8142f] to-[#3a0c16] py-5" aria-hidden="true">
      <div ref={trackRef} className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  )
}

// ─── 10. yıl öne çıkanlar ────────────────────────────────────────────────────
function Highlights() {
  const { t } = useLocale()
  const L = useL()
  return (
    <section className="velvet relative px-4 py-20">
      <div className="absolute inset-0 bg-ink/65" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <Reveal>
          <h2 className="gold-foil font-display text-4xl font-bold leading-tight sm:text-5xl">{t('highlights.title')}</h2>
          <p className="mt-4 text-lg text-ivory/85">{t('highlights.lead')}</p>
        </Reveal>
        <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal as="li" key={h.en} delay={i * 60} className="flex items-start gap-3 text-lg text-ivory">
              <svg viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0 fill-gold" aria-hidden="true">
                <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" />
              </svg>
              {L(h)}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ─── Bilet (sadece WhatsApp) ─────────────────────────────────────────────────
function Tickets() {
  const { t } = useLocale()
  const steps = [t('tickets.step1'), t('tickets.step2'), t('tickets.step3')]
  return (
    <section id="tickets" className="scroll-mt-20 bg-ink px-4 py-24">
      <Reveal className="mx-auto max-w-5xl" from="zoom">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#b8142f] via-[#7a1022] to-[#3a0c16] p-8 ring-1 ring-gold/40 sm:p-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 bg-[radial-gradient(circle,rgba(232,189,85,0.25),transparent_65%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <h2 className="font-display text-4xl font-bold leading-tight text-ivory sm:text-5xl">{t('tickets.title')}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ivory/80">{t('tickets.lead')}</p>
              <p className="mt-4 rounded-2xl bg-black/25 px-5 py-4 text-ivory/90">{t('tickets.hotelNote')}</p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <TicketButton label={t('tickets.cta')} />
              </div>
            </div>
            <ol className="space-y-4">
              {steps.map((s, i) => (
                <li key={s} className="flex items-start gap-4 rounded-2xl bg-black/25 p-5">
                  <span className="gold-foil font-display text-4xl font-bold leading-none">{i + 1}</span>
                  <span className="pt-1 text-lg text-ivory">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

// ─── Mekân ───────────────────────────────────────────────────────────────────
const hotelImages = [
  { src: '/images/festival-5.jpeg', alt: 'Green Park Hotel Pendik' },
  { src: '/images/festival-2.jpeg', alt: 'Green Park Hotel Pendik – açık havuz' },
  { src: '/images/festival-3.jpeg', alt: 'Green Park Hotel Pendik – kapalı havuz' },
  { src: '/images/festival-6.jpeg', alt: 'Green Park Hotel Pendik – gece' },
]

function Venue({ venue }: { venue: NonNullable<SiteContent['venue']> }) {
  const { t, locale } = useLocale()
  const address = locale === 'en' ? venue.address_en || venue.address : venue.address
  return (
    <section id="venue" className="scroll-mt-20 bg-[radial-gradient(ellipse_55%_40%_at_50%_0%,rgba(232,189,85,0.10),#070506_75%)] px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading title={venue.name || DEFAULT_VENUE.name!} lead={t('venue.lead')} />
        </Reveal>
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:grid-cols-4">
          {hotelImages.map((img, i) => (
            <Reveal
              key={img.src}
              delay={i * 90}
              className={`group relative overflow-hidden rounded-3xl ${i === 0 ? 'col-span-2 row-span-2' : ''} ${i === 1 ? 'row-span-2' : ''}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="scroll-zoom object-cover"
              />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:items-stretch">
          <div className="flex flex-col justify-center rounded-3xl border border-gold/30 bg-ink/60 p-7">
            <p className="font-script text-4xl leading-none text-gold-light">{venue.description || DEFAULT_VENUE.description}</p>
            <p className="mt-4 text-ivory/85">{address}</p>
          </div>
          <div className="overflow-hidden rounded-3xl ring-1 ring-gold/30">
            <iframe
              src={venue.map_embed_url || DEFAULT_VENUE.map_embed_url}
              width="100%"
              height="320"
              style={{ border: 0, filter: 'grayscale(0.4) contrast(1.05)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t('venue.mapTitle')}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Anılar (geçmiş festivaller) ─────────────────────────────────────────────
const memories = [
  { src: '/images/festival-8.jpeg', alt: 'Istanbul Zumba Festival – sahne önü' },
  { src: '/images/hero-poster.jpg', alt: 'Istanbul Zumba Festival – salon' },
  { src: '/images/festival-9.jpeg', alt: 'Istanbul Zumba Festival – master class' },
  { src: '/images/past-festivals.jpeg', alt: 'Istanbul Zumba Festival – geçmiş festivaller' },
]

function Memories() {
  const { t } = useLocale()
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="bg-[radial-gradient(ellipse_60%_45%_at_50%_100%,rgba(184,20,47,0.16),#070506_75%)] px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading title={t('gallery.title')} lead={t('gallery.subtitle')} />
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="overflow-hidden rounded-3xl ring-1 ring-gold/30">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src="https://www.youtube-nocookie.com/embed/m98gPq5p3jA"
                title="Istanbul Zumba Festival – Highlights"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-3">
            {memories.map((m, i) => (
              <Reveal key={m.src} delay={i * 80}>
                <button
                  onClick={() => setOpen(i)}
                  aria-label={`${t('gallery.zoom')}: ${m.alt}`}
                  className="group relative block aspect-square w-full overflow-hidden rounded-2xl"
                >
                  <Image src={m.src} alt={m.alt} fill sizes="25vw" className="scroll-zoom object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent opacity-0 transition group-hover:opacity-100" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      {open !== null && <Lightbox images={memories} initialIndex={open} onClose={() => setOpen(null)} />}
    </section>
  )
}

// ─── İletişim + Footer ───────────────────────────────────────────────────────
function Contact() {
  const { t } = useLocale()
  return (
    <section className="bg-ink px-4 py-20">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="gold-foil font-display text-4xl font-bold sm:text-5xl">{t('contact.subtitle')}</h2>
        <p className="mt-4 text-lg text-ivory/85">{t('contact.lead')}</p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={whatsappLink(t('whatsapp.infoMessage'))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#25d366] px-8 py-4 font-semibold text-[#06240f] transition hover:scale-105 hover:brightness-110"
          >
            <WhatsAppIcon className="h-6 w-6" /> WhatsApp
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-gold/60 px-8 py-4 font-semibold text-gold-light transition hover:scale-105 hover:bg-gold/10"
          >
            Instagram · @istanbulzumbafestival
          </a>
        </div>
      </Reveal>
    </section>
  )
}

function Footer() {
  const { t } = useLocale()
  return (
    <footer className="border-t border-gold/20 bg-[#030203] px-4 py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
        <Image src="/images/izf-10-logo.png" alt="10th International Istanbul Zumba Festival" width={120} height={120} className="h-28 w-28" />
        <nav className="flex flex-wrap justify-center gap-5 text-sm" aria-label={t('footer.legal')}>
          <a href="/kvkk" className="text-ivory/55 transition hover:text-gold-light">{t('footer.kvkk')}</a>
          <a href="/gizlilik" className="text-ivory/55 transition hover:text-gold-light">{t('footer.privacy')}</a>
          <a href="/cerez-politikasi" className="text-ivory/55 transition hover:text-gold-light">{t('footer.cookies')}</a>
        </nav>
        <div className="space-y-1 text-sm text-ivory/45">
          <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
          <p>{t('footer.trademark')}</p>
          <p className="pt-2 text-xs text-ivory/35">
            {t('footer.credit')}:{' '}
            <a href="https://topqara.dev" target="_blank" rel="noopener noreferrer" className="text-ivory/55 transition hover:text-gold-light">
              topqara
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── Sayfa ───────────────────────────────────────────────────────────────────

// SİTE KAPALI - BU DEĞİŞKENİ TRUE YAPARAK SİTEYİ KAPATABİLİRSİNİZ
const SITE_KAPALI = false

function SiteKapali() {
  const { t } = useLocale()
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-4 text-center">
      <h1 className="mb-6 font-display text-4xl font-bold text-ivory md:text-6xl">{t('closed.title')}</h1>
      <p className="max-w-xl text-xl text-ivory/70">{t('closed.message')}</p>
    </div>
  )
}

export default function Page() {
  const [venue, setVenue] = useState<NonNullable<SiteContent['venue']>>(DEFAULT_VENUE)

  useEffect(() => {
    api
      .getSiteContent()
      .then((c) => {
        if (c?.venue?.name) setVenue({ ...DEFAULT_VENUE, ...c.venue })
      })
      .catch(() => {})
  }, [])

  if (SITE_KAPALI) return <SiteKapali />

  return (
    <main className="min-h-full overflow-x-clip bg-ink text-ivory">
      <ScrollProgress />
      <StageHero />
      <CountdownSection />
      <Program />
      <NameMarquee />
      <Lineup />
      <Highlights />
      <Tickets />
      <Venue venue={venue} />
      <Memories />
      <Contact />
      <Footer />
    </main>
  )
}

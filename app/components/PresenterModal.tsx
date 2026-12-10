'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { useLocale } from '../context/LocaleContext'
import { presenterTitle, whatsappLink, type Presenter } from '../lib/festival'
import { WhatsAppIcon } from './TicketClient'

/** Eğitmen kişi kartı: isme tıklayınca açılır. */
export default function PresenterModal({
  presenter,
  role,
  onClose,
}: {
  presenter: Presenter
  role: string
  onClose: () => void
}) {
  const { t, locale } = useLocale()
  const closeRef = useRef<HTMLButtonElement>(null)
  const title = presenterTitle(presenter.name)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="presenter-name"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-popIn relative grid max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] bg-gradient-to-br from-[#2a0a12] via-[#120b0d] to-[#070506] shadow-[0_40px_120px_-20px_rgba(212,21,58,0.6)] ring-1 ring-gold/50 sm:rounded-[2rem] md:grid-cols-[minmax(0,300px)_1fr]"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label={t('common.close')}
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/40 text-ivory transition hover:bg-black/70"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
        </button>

        {/* Görsel */}
        <div className="relative h-[42svh] w-full overflow-hidden md:aspect-[9/16] md:h-auto">
          {presenter.poster ? (
            <Image src={presenter.poster} alt={presenter.name} fill sizes="(min-width: 768px) 300px, 100vw" quality={90} className="object-cover object-[50%_20%] md:object-top" />
          ) : (
            // Henüz posteri olmayan isimler için festival logosu
            <div className="velvet absolute inset-0 grid place-items-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(246,197,68,0.35),transparent_62%)]" />
              <Image src="/images/izf-10-logo.png" alt="" width={260} height={260} className="relative h-auto w-[55%] max-w-[220px] drop-shadow-[0_10px_40px_rgba(246,197,68,0.45)]" />
            </div>
          )}
        </div>

        {/* Bilgi */}
        <div className="flex flex-col gap-5 p-7 sm:p-9">
          <div>
            <p className="font-script text-4xl leading-none text-gold-light">{role}</p>
            <h3 id="presenter-name" className="mt-1 font-display text-4xl font-bold leading-tight text-ivory">
              {presenter.name}
            </h3>
            {presenter.country && <p className="mt-2 text-lg text-ivory/85">{presenter.country[locale]}</p>}
          </div>

          {(title || presenter.note) && (
            <p className="rounded-2xl bg-black/25 px-5 py-4 leading-relaxed text-ivory/90">
              {title ? title[locale] : presenter.note![locale]}
            </p>
          )}

          <p className="text-ivory/90">{t('presenterCard.onStage')}</p>

          <div className="mt-auto flex flex-col gap-3 pt-2">
            <a
              href={whatsappLink(t('presenterCard.whatsappMessage', { name: presenter.name }))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-b from-[#ffe797] via-[#f6c544] to-[#c08a1c] px-6 py-3.5 font-semibold text-[#3a0814] transition hover:scale-[1.02] hover:brightness-110"
            >
              <WhatsAppIcon className="h-5 w-5" /> {t('presenterCard.cta')}
            </a>
            {presenter.instagram?.map((h) => (
              <a
                key={h}
                href={`https://www.instagram.com/${h}/`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram: @${h}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] px-6 py-3 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(214,36,159,0.7)] transition hover:scale-[1.02] hover:brightness-110"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" /></svg>
                @{h}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

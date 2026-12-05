'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useLocale } from '../context/LocaleContext'
import { FESTIVAL_START } from '../lib/festival'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calcTimeLeft(target: string): TimeLeft {
  const diff = Math.max(0, new Date(target).getTime() - Date.now())
  const total = Math.floor(diff / 1000)
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  }
}

/**
 * Tek bir rakam: değiştiğinde eskisi sallanarak düşer, yenisi yukarıdan
 * zıplayıp kalça hareketiyle yerine oturur. Hareketin büyüklüğü --amp ile
 * ayarlanır (saniye küçük, gün en büyük).
 */
function DancingDigit({ char }: { char: string }) {
  const [cur, setCur] = useState(char)
  const [prev, setPrev] = useState<string | null>(null)
  const [beat, setBeat] = useState(0)
  const last = useRef(char)

  useEffect(() => {
    if (char === last.current) return
    const old = last.current
    last.current = char
    const id = setTimeout(() => {
      setPrev(old)
      setCur(char)
      setBeat((b) => b + 1)
    }, 0)
    return () => clearTimeout(id)
  }, [char])

  return (
    <span className="relative inline-block">
      {prev !== null && (
        <span
          key={`o${beat}`}
          aria-hidden="true"
          className="digit-out absolute inset-0"
          onAnimationEnd={() => setPrev(null)}
        >
          <span className="gold-foil">{prev}</span>
        </span>
      )}
      <span key={`n${beat}`} className={beat > 0 ? 'digit-in inline-block' : 'inline-block'}>
        <span className="gold-foil">{cur}</span>
      </span>
    </span>
  )
}

const EMPTY: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 }

export default function Countdown({ targetDate = FESTIVAL_START }: { targetDate?: string }) {
  const { t } = useLocale()
  const [time, setTime] = useState<TimeLeft | null>(null)

  useEffect(() => {
    const tick = () => setTime(calcTimeLeft(targetDate))
    const first = setTimeout(tick, 0)
    const id = setInterval(tick, 1000)
    return () => {
      clearTimeout(first)
      clearInterval(id)
    }
  }, [targetDate])

  const d = time ?? EMPTY
  const units = [
    { label: t('countdown.days'), value: String(d.days), amp: 1.35 },
    { label: t('countdown.hours'), value: String(d.hours).padStart(2, '0'), amp: 1 },
    { label: t('countdown.minutes'), value: String(d.minutes).padStart(2, '0'), amp: 0.7 },
    { label: t('countdown.seconds'), value: String(d.seconds).padStart(2, '0'), amp: 0.28 },
  ]

  return (
    <div
      className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
      role="timer"
      aria-live="off"
      aria-label={`${d.days} ${t('countdown.days')}, ${d.hours} ${t('countdown.hours')}, ${d.minutes} ${t('countdown.minutes')}`}
    >
      {units.map(({ label, value, amp }) => (
        <div
          key={label}
          className="relative flex flex-col items-center justify-center rounded-[28px] bg-gradient-to-b from-[#161012] to-[#0b0809] px-4 py-6 sm:py-8"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(233,185,73,0.45), 0 24px 50px -26px rgba(184,20,47,0.55)' }}
        >
          {/* ampul çerçeve */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[6px] rounded-[22px]"
            style={{
              backgroundImage: 'radial-gradient(circle, #ffe08a 0 2px, transparent 2.5px)',
              backgroundSize: '16px 16px',
              WebkitMask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
              mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
              padding: '4px',
              opacity: 0.55,
            }}
          />
          <span
            className="flex font-display text-5xl font-bold tabular-nums leading-none sm:text-6xl lg:text-7xl"
            style={{ '--amp': amp } as CSSProperties}
          >
            {time ? (
              // sağdan indeksleniyor: gün sayısı 100 → 99 olduğunda birler basamağı aynı kalır
              value.split('').map((ch, i) => <DancingDigit key={value.length - i} char={ch} />)
            ) : (
              <span className="gold-foil">–</span>
            )}
          </span>
          <span className="mt-3 text-sm font-medium tracking-wide text-ivory/70">{label}</span>
        </div>
      ))}
    </div>
  )
}

import type { CSSProperties } from 'react'

/**
 * Perdenin üstüne asılı sahne spotu (yandan görünüm).
 * Askı kolu ve kelepçe sabit; gövde, kolun ucundaki topuz etrafında döner,
 * ışık hüzmesi de lensle birlikte döner.
 */
export default function StageSpot({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left'
  const id = `spot-${side}`
  return (
    <div
      aria-hidden="true"
      className={`spot-power pointer-events-none absolute top-[74px] z-30 w-[40px] sm:top-[84px] sm:w-[58px] lg:w-[66px] ${
        isLeft ? 'left-[3%] sm:left-[6.5%]' : 'right-[3%] sm:right-[6.5%]'
      }`}
    >
      <div className="relative aspect-[80/120] w-full">
        {/* dönen kısım: gövde + lens + hüzme (pivot: topuz, y=50/120) */}
        <div
          className="stage-spot absolute inset-0"
          style={{ '--aim': isLeft ? '-30deg' : '30deg', transformOrigin: '50% 41.667%', animationDelay: isLeft ? '0s' : '-5.5s' } as CSSProperties}
        >
          <div className="spot-beam absolute left-1/2 top-[76%] h-[135svh] w-[130svh] -translate-x-1/2" />
          <div className="spot-lens absolute left-1/2 top-[66%] h-[26%] w-[140%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,236,170,0.8),rgba(255,200,90,0.25)_45%,transparent_70%)] blur-md" />
          <svg viewBox="0 0 80 120" className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_8px_14px_rgba(0,0,0,0.75)]">
            <defs>
              <linearGradient id={`${id}-body`} x1="0" x2="1">
                <stop offset="0" stopColor="#0d0a0b" />
                <stop offset="0.3" stopColor="#3a2f34" />
                <stop offset="0.5" stopColor="#4d4045" />
                <stop offset="1" stopColor="#0e0a0b" />
              </linearGradient>
              <linearGradient id={`${id}-gold`} x1="0" x2="1">
                <stop offset="0" stopColor="#7a5210" />
                <stop offset="0.4" stopColor="#f8e2a6" />
                <stop offset="0.7" stopColor="#e8bd55" />
                <stop offset="1" stopColor="#6e4a0e" />
              </linearGradient>
              <radialGradient id={`${id}-lens`} cx="0.5" cy="0.35" r="0.65">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.35" stopColor="#fff3c4" />
                <stop offset="0.75" stopColor="#ffcf5a" />
                <stop offset="1" stopColor="#d58a1c" />
              </radialGradient>
            </defs>
            {/* arka kapak */}
            <rect x="24" y="16" width="32" height="8" rx="4" fill="#151012" />
            {/* gövde */}
            <rect x="19" y="21" width="42" height="62" rx="6" fill={`url(#${id}-body)`} />
            {[27, 32, 37].map((y) => (
              <rect key={y} x="22" y={y} width="36" height="2" rx="1" fill="#070506" opacity="0.9" />
            ))}
            <rect x="19" y="66" width="42" height="1.8" fill={`url(#${id}-gold)`} opacity="0.9" />
            {/* ön çember + lens */}
            <rect x="14" y="80" width="52" height="9" rx="3.5" fill={`url(#${id}-gold)`} />
            <ellipse cx="40" cy="91" rx="23" ry="5.5" fill={`url(#${id}-lens)`} />
            <ellipse cx="34" cy="89.8" rx="7" ry="1.5" fill="#ffffff" opacity="0.9" />
          </svg>
        </div>

        {/* sabit kısım: kelepçe + askı kolu + topuz (gövdenin önünde) */}
        <svg viewBox="0 0 80 120" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id={`${id}-arm`} x1="0" x2="1">
              <stop offset="0" stopColor="#120d0f" />
              <stop offset="0.5" stopColor="#3a2f34" />
              <stop offset="1" stopColor="#120d0f" />
            </linearGradient>
            <radialGradient id={`${id}-knob`} cx="0.35" cy="0.35" r="0.7">
              <stop offset="0" stopColor="#fff4c2" />
              <stop offset="0.5" stopColor="#e8bd55" />
              <stop offset="1" stopColor="#6e4a0e" />
            </radialGradient>
          </defs>
          <rect x="29" y="-6" width="22" height="9" rx="2" fill="#1a1416" stroke="#8a6420" strokeWidth="1.2" />
          <rect x="36.5" y="2" width="7" height="48" rx="2" fill={`url(#${id}-arm)`} stroke="#000" strokeOpacity="0.5" strokeWidth="0.6" />
          <circle cx="40" cy="50" r="7.5" fill={`url(#${id}-knob)`} stroke="#3a2808" strokeWidth="1" />
          <circle cx="40" cy="50" r="2.2" fill="#3a2808" />
        </svg>
      </div>
    </div>
  )
}

import React from 'react'

export function RoyalDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#d8b66e]/70" />
      <svg width="42" height="22" viewBox="0 0 42 22" fill="none" className="text-[#d8b66e] shrink-0">
        <path
          d="M21 2C23.5 6.5 27 8.5 31 11C27 13.5 23.5 15.5 21 20C18.5 15.5 15 13.5 11 11C15 8.5 18.5 6.5 21 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="rgba(216,182,110,0.18)"
        />
        <circle cx="21" cy="11" r="2.3" fill="#f1d99b" />
        <path d="M2 11H9M33 11H40" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
        <circle cx="6" cy="11" r="1.2" fill="currentColor" opacity="0.7" />
        <circle cx="36" cy="11" r="1.2" fill="currentColor" opacity="0.7" />
      </svg>
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#d8b66e]/70" />
    </div>
  )
}

export function RoyalArchCrest({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 46"
      fill="none"
      className={`mx-auto text-[#d8b66e] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M15 36C48 36 74 28 110 8C146 28 172 36 205 36"
        stroke="url(#archGold)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M42 38C68 38 86 31 110 17C134 31 152 38 178 38"
        stroke="url(#archGold)"
        strokeWidth="0.8"
        opacity="0.6"
      />
      <path
        d="M110 2L114.5 9.5L110 17L105.5 9.5L110 2Z"
        fill="#f1d99b"
        opacity="0.9"
      />
      <circle cx="15" cy="36" r="2" fill="#d8b66e" opacity="0.8" />
      <circle cx="205" cy="36" r="2" fill="#d8b66e" opacity="0.8" />
      <defs>
        <linearGradient id="archGold" x1="15" y1="8" x2="205" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d8b66e" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="#f1d99b" />
          <stop offset="1" stopColor="#d8b66e" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function RoyalMandalaHalo({ className = '' }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 360 360" fill="none" className="w-full h-full">
        <g className="origin-center animate-spin-slow" style={{ transformOrigin: '180px 180px' }}>
          <circle
            cx="180"
            cy="180"
            r="164"
            stroke="#d8b66e"
            strokeWidth="0.75"
            strokeDasharray="6 8"
            opacity="0.35"
          />
          {Array.from({ length: 12 }, (_, idx) => {
            const angle = idx * 30
            return (
              <path
                key={idx}
                d="M180 18 L186 38 L180 46 L174 38 Z"
                fill="#f1d99b"
                opacity="0.22"
                transform={`rotate(${angle} 180 180)`}
              />
            )
          })}
        </g>
        <g className="origin-center animate-spin-reverse-slow" style={{ transformOrigin: '180px 180px' }}>
          <circle
            cx="180"
            cy="180"
            r="128"
            stroke="#f1d99b"
            strokeWidth="0.75"
            strokeDasharray="2 10"
            opacity="0.3"
          />
          {Array.from({ length: 8 }, (_, idx) => {
            const angle = idx * 45
            return (
              <circle
                key={idx}
                cx="180"
                cy="52"
                r="2.2"
                fill="#d8b66e"
                opacity="0.4"
                transform={`rotate(${angle} 180 180)`}
              />
            )
          })}
        </g>
      </svg>
    </div>
  )
}

export function SectionHeading({ eyebrow, title, subtitle, id }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 px-4">
      {eyebrow && (
        <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-[#d8b66e] font-medium mb-3">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-royal text-3xl sm:text-5xl font-semibold text-gold-gradient tracking-wide leading-tight"
      >
        {title}
      </h2>
      <RoyalDivider className="my-4" />
      {subtitle && (
        <p className="text-[#c4b2c4] text-sm sm:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}

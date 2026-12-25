import React, { useMemo } from 'react'
import { ChevronDown, Sparkles, Calendar, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { RoyalArchCrest, RoyalDivider, RoyalMandalaHalo } from './RoyalOrnament'

export default function HeroSection() {
  const { t } = useLanguage()

  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 17 + 7) % 96}%`,
        top: `${(idx * 23 + 9) % 90}%`,
        size: 3 + (idx % 4) * 1.5,
        delay: `${(idx % 7) * 0.75}s`,
        duration: `${4.5 + (idx % 5) * 1.1}s`,
      })),
    []
  )

  const handleExplore = () => {
    const coupleEl = document.getElementById('couple')
    if (coupleEl) {
      coupleEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      aria-label="Royal Wedding Hero Cover"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-8 py-14 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 35%, #371b42 0%, #24132a 42%, #160b1b 85%, #110715 100%)',
      }}
    >
      {/* Floating golden particles & subtle sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full animate-float-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background:
                p.id % 3 === 0
                  ? 'radial-gradient(circle, #fff8eb 0%, #f1d99b 50%, transparent 100%)'
                  : 'radial-gradient(circle, #f1d99b 0%, #d8b66e 60%, transparent 100%)',
              boxShadow: '0 0 12px rgba(241, 217, 155, 0.75)',
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Ornate royal double border frame */}
      <div className="relative z-10 w-full max-w-4xl mx-auto rounded-[28px] border border-[#d8b66e]/40 p-2 sm:p-3 shadow-[0_30px_90px_rgba(0,0,0,0.75)] bg-[#160b1b]/45 backdrop-blur-sm">
        <div className="relative rounded-[22px] border border-[#f1d99b]/35 px-5 py-12 sm:px-12 sm:py-16 md:py-20 text-center overflow-hidden">
          <RoyalMandalaHalo className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] opacity-40" />
          {/* Corner Royal Filigree Accents */}
          <span className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-[#d8b66e]/70 rounded-tl-lg pointer-events-none" />
          <span className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-[#d8b66e]/70 rounded-tr-lg pointer-events-none" />
          <span className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-[#d8b66e]/70 rounded-bl-lg pointer-events-none" />
          <span className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-[#d8b66e]/70 rounded-br-lg pointer-events-none" />

          <RoyalArchCrest className="w-44 sm:w-56 mb-4 opacity-90" />

          <p className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.26em] text-[#d8b66e] font-medium mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#f1d99b]" />
            {t.hero.preTitle}
            <Sparkles className="w-3.5 h-3.5 text-[#f1d99b]" />
          </p>

          {/* Couple Names with Glowing Royal Ampersand */}
          <h1 className="font-royal text-5xl sm:text-7xl md:text-8xl font-semibold leading-[1.08] tracking-wide text-gold-gradient animate-gold-pulse">
            <span className="block sm:inline">{t.hero.groomFirst}</span>
            <span
              className="block sm:inline-block mx-0 sm:mx-5 my-1 sm:my-0 font-royal italic font-normal text-4xl sm:text-6xl md:text-7xl text-[#f1d99b]"
              style={{ textShadow: '0 0 28px rgba(241, 217, 155, 0.65)' }}
            >
              &amp;
            </span>
            <span className="block sm:inline">{t.hero.brideFirst}</span>
          </h1>

          <RoyalDivider className="my-6 sm:my-7" />

          <p className="max-w-xl mx-auto text-base sm:text-lg text-[#f8eddb]/90 font-light leading-relaxed mb-7">
            {t.hero.invitationLine}
          </p>

          {/* Date & Location Badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-[#f1d99b] mb-9">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#d8b66e]/35 bg-[#24132a]/70">
              <Calendar className="w-4 h-4 text-[#d8b66e]" />
              {t.hero.dateDisplay}
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#d8b66e]/35 bg-[#24132a]/70">
              <MapPin className="w-4 h-4 text-[#d8b66e]" />
              {t.hero.locationDisplay}
            </span>
          </div>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={handleExplore}
            className="btn-royal-gold inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm sm:text-base font-semibold tracking-wider uppercase shadow-royal-glow focus:outline-none focus:ring-2 focus:ring-[#f1d99b] focus:ring-offset-2 focus:ring-offset-[#160b1b]"
          >
            {t.hero.exploreBtn}
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  )
}
